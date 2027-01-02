from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.authentication import HMSSessionAuthentication

from .permissions import (
    CanAddRoles,
    CanAddUsers,
    CanChangeRoles,
    CanChangeUsers,
    CanViewRoles,
    CanViewUsers,
)
from .selectors import (
    get_available_permissions,
    get_role,
    get_roles,
    get_user,
    get_users,
)
from .serializers import (
    AvailablePermissionSerializer,
    RoleCreateSerializer,
    RoleSerializer,
    RoleUpdateSerializer,
    UserCreateSerializer,
    UserListSerializer,
    UserUpdateSerializer,
)
from .services import (
    AdministrationError,
    create_role,
    create_user,
    deactivate_user,
    reactivate_user,
    update_role,
    update_user,
)


class AdministrationAPIView(APIView):
    authentication_classes = [HMSSessionAuthentication]


class UserListCreateView(AdministrationAPIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [CanViewUsers()]

        if self.request.method == "POST":
            return [CanAddUsers()]

        return [IsAuthenticated()]

    def get(self, request):
        search = request.query_params.get("search")
        active = request.query_params.get("is_active")

        is_active = None

        if active is not None:
            if active.lower() not in {"true", "false"}:
                return Response(
                    {"detail": "is_active must be true or false."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            is_active = active.lower() == "true"

        users = get_users(
            search=search,
            is_active=is_active,
        )

        return Response(
            UserListSerializer(users, many=True).data
        )

    def post(self, request):
        serializer = UserCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            user = create_user(
                actor=request.user,
                **serializer.validated_data,
            )
        except AdministrationError as exc:
            return Response(
                {"detail": str(exc)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            UserListSerializer(user).data,
            status=status.HTTP_201_CREATED,
        )


class UserDetailView(AdministrationAPIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [CanViewUsers()]

        if self.request.method in {"PATCH", "PUT"}:
            return [CanChangeUsers()]

        return [IsAuthenticated()]

    def get(self, request, user_id):
        user = get_user(user_id=user_id)

        if user is None:
            return Response(
                {"detail": "User not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        return Response(UserListSerializer(user).data)

    def patch(self, request, user_id):
        return self._update(request, user_id)

    def put(self, request, user_id):
        return self._update(request, user_id)

    def _update(self, request, user_id):
        user = get_user(user_id=user_id)

        if user is None:
            return Response(
                {"detail": "User not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        if user.is_superuser:
            return Response(
                {"detail": "Superuser accounts cannot be modified here."},
                status=status.HTTP_403_FORBIDDEN,
            )

        serializer = UserUpdateSerializer(
            user,
            data=request.data,
            partial=True,
        )
        serializer.is_valid(raise_exception=True)

        try:
            user = update_user(
                user=user,
                actor=request.user,
                changes=serializer.validated_data,
            )
        except AdministrationError as exc:
            return Response(
                {"detail": str(exc)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(UserListSerializer(user).data)


class UserDeactivateView(AdministrationAPIView):
    permission_classes = [CanChangeUsers]

    def post(self, request, user_id):
        user = get_user(user_id=user_id)

        if user is None:
            return Response(
                {"detail": "User not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        if user.pk == request.user.pk:
            return Response(
                {"detail": "You cannot deactivate your own account."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            user = deactivate_user(user=user)
        except AdministrationError as exc:
            return Response(
                {"detail": str(exc)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(UserListSerializer(user).data)


class UserReactivateView(AdministrationAPIView):
    permission_classes = [CanChangeUsers]

    def post(self, request, user_id):
        user = get_user(user_id=user_id)

        if user is None:
            return Response(
                {"detail": "User not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        try:
            user = reactivate_user(user=user)
        except AdministrationError as exc:
            return Response(
                {"detail": str(exc)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(UserListSerializer(user).data)


class RoleListCreateView(AdministrationAPIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [CanViewRoles()]

        if self.request.method == "POST":
            return [CanAddRoles()]

        return [IsAuthenticated()]

    def get(self, request):
        roles = get_roles(
            search=request.query_params.get("search")
        )

        return Response(
            RoleSerializer(roles, many=True).data
        )

    def post(self, request):
        serializer = RoleCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            role = create_role(
                actor=request.user,
                **serializer.validated_data,
            )
        except AdministrationError as exc:
            return Response(
                {"detail": str(exc)},
                status=status.HTTP_400_BAD_REQUEST,
            )
        except DjangoValidationError as exc:
            return Response(
                {"detail": exc.messages},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            RoleSerializer(role).data,
            status=status.HTTP_201_CREATED,
        )


class RoleDetailView(AdministrationAPIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [CanViewRoles()]

        if self.request.method in {"PATCH", "PUT", "DELETE"}:
            return [CanChangeRoles()]

        return [IsAuthenticated()]

    def get(self, request, role_id):
        role = get_role(role_id=role_id)

        if role is None:
            return Response(
                {"detail": "Role not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        return Response(RoleSerializer(role).data)

    def patch(self, request, role_id):
        return self._update(request, role_id)

    def put(self, request, role_id):
        return self._update(request, role_id)

    def _update(self, request, role_id):
        role = get_role(role_id=role_id)

        if role is None:
            return Response(
                {"detail": "Role not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = RoleUpdateSerializer(
            role,
            data=request.data,
            partial=True,
        )
        serializer.is_valid(raise_exception=True)

        try:
            role = update_role(
                actor=request.user,
                role=role,
                **serializer.validated_data,
            )
        except AdministrationError as exc:
            return Response(
                {"detail": str(exc)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(RoleSerializer(role).data)

    def delete(self, request, role_id):
        from .services import delete_role

        role = get_role(role_id=role_id)

        if role is None:
            return Response(
                {"detail": "Role not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        try:
            delete_role(role=role)
        except AdministrationError as exc:
            return Response(
                {"detail": str(exc)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(status=status.HTTP_204_NO_CONTENT)


class PermissionListView(AdministrationAPIView):
    permission_classes = [CanViewRoles]

    def get(self, request):
        permissions = get_available_permissions(
            search=request.query_params.get("search"),
            app_label=request.query_params.get("app"),
        )

        return Response(
            AvailablePermissionSerializer(
                permissions,
                many=True,
            ).data
        )