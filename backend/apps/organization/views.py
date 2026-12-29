from django.core.exceptions import ValidationError as DjangoValidationError
from drf_spectacular.utils import extend_schema
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from apps.accounts.authentication import HMSSessionAuthentication

from .models import DepartmentMembership
from .permissions import (
    CanChangeDepartments,
    CanDeactivateDepartments,
    CanManageDepartmentMemberships,
    CanManageDepartments,
    CanViewDepartmentMemberships,
    CanViewDepartments,
)
from .selectors import (
    get_department,
    get_department_members,
    get_departments,
    get_user_departments,
)
from .serializers import (
    DepartmentMembershipSerializer,
    DepartmentSerializer,
)
from .services import (
    DepartmentAlreadyExistsError,
    DepartmentMembershipAlreadyExistsError,
    InvalidDepartmentMembershipError,
    assign_department,
    create_department,
    deactivate_department,
    remove_department_membership,
    update_department,
)


class OrganizationAPIView(APIView):
    """Base API view for Organization endpoints."""

    authentication_classes = [HMSSessionAuthentication]


class DepartmentListCreateView(OrganizationAPIView):
    def get_permissions(self):
        method = self.request.method

        if method in {"GET", "HEAD"}:
            return [CanViewDepartments()]

        if method == "POST":
            return [CanManageDepartments()]

        return [IsAuthenticated()]

    @extend_schema(responses=DepartmentSerializer(many=True))
    def get(self, request):
        departments = get_departments(active_only=True)
        serializer = DepartmentSerializer(departments, many=True)

        return Response(serializer.data)

    @extend_schema(
        request=DepartmentSerializer,
        responses={201: DepartmentSerializer},
    )
    def post(self, request):
        serializer = DepartmentSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            department = create_department(**serializer.validated_data)
        except DepartmentAlreadyExistsError:
            return Response(
                {"detail": "A department with this name or code already exists."},
                status=status.HTTP_409_CONFLICT,
            )
        except DjangoValidationError as exc:
            return Response(
                {"detail": exc.messages},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            DepartmentSerializer(department).data,
            status=status.HTTP_201_CREATED,
        )


class DepartmentDetailView(OrganizationAPIView):
    def get_permissions(self):
        method = self.request.method

        if method in {"GET", "HEAD"}:
            return [CanViewDepartments()]

        if method == "PATCH":
            return [CanChangeDepartments()]

        if method == "DELETE":
            return [CanDeactivateDepartments()]

        return [IsAuthenticated()]

    def get_object(self, department_id):
        return get_department(department_id=department_id)

    @extend_schema(responses=DepartmentSerializer)
    def get(self, request, department_id):
        department = self.get_object(department_id)

        if department is None:
            return Response(
                {"detail": "Department not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        return Response(DepartmentSerializer(department).data)

    @extend_schema(
        request=DepartmentSerializer,
        responses=DepartmentSerializer,
    )
    def patch(self, request, department_id):
        department = self.get_object(department_id)

        if department is None:
            return Response(
                {"detail": "Department not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        serializer = DepartmentSerializer(
            department,
            data=request.data,
            partial=True,
        )
        serializer.is_valid(raise_exception=True)

        try:
            department = update_department(
                department=department,
                **serializer.validated_data,
            )
        except DepartmentAlreadyExistsError:
            return Response(
                {"detail": "A department with this name or code already exists."},
                status=status.HTTP_409_CONFLICT,
            )
        except DjangoValidationError as exc:
            return Response(
                {"detail": exc.messages},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(DepartmentSerializer(department).data)

    def delete(self, request, department_id):
        department = self.get_object(department_id)

        if department is None:
            return Response(
                {"detail": "Department not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        deactivate_department(department=department)

        return Response(status=status.HTTP_204_NO_CONTENT)


class DepartmentMembershipListCreateView(OrganizationAPIView):
    def get_permissions(self):
        method = self.request.method

        if method in {"GET", "HEAD"}:
            return [CanViewDepartmentMemberships()]

        if method == "POST":
            return [CanManageDepartmentMemberships()]

        return [IsAuthenticated()]

    @extend_schema(responses=DepartmentMembershipSerializer(many=True))
    def get(self, request):
        department_id = request.query_params.get("department")

        if department_id is not None:
            try:
                department_id = int(department_id)
            except (TypeError, ValueError):
                return Response(
                    {"detail": "Department ID must be a valid integer."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            if department_id <= 0:
                return Response(
                    {"detail": "Department ID must be a positive integer."},
                    status=status.HTTP_400_BAD_REQUEST,
                )

            department = get_department(department_id=department_id)

            if department is None:
                return Response(
                    {"detail": "Department not found."},
                    status=status.HTTP_404_NOT_FOUND,
                )

            memberships = get_department_members(department=department)
        else:
            memberships = get_user_departments(user=request.user)

        serializer = DepartmentMembershipSerializer(
            memberships,
            many=True,
        )

        return Response(serializer.data)

    @extend_schema(
        request=DepartmentMembershipSerializer,
        responses={201: DepartmentMembershipSerializer},
    )
    def post(self, request):
        serializer = DepartmentMembershipSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            membership = assign_department(
                **serializer.validated_data,
            )
        except DepartmentMembershipAlreadyExistsError:
            return Response(
                {"detail": "This user is already assigned to this department."},
                status=status.HTTP_409_CONFLICT,
            )
        except InvalidDepartmentMembershipError as exc:
            return Response(
                {"detail": str(exc)},
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            DepartmentMembershipSerializer(membership).data,
            status=status.HTTP_201_CREATED,
        )


class DepartmentMembershipDetailView(OrganizationAPIView):
    permission_classes = [CanManageDepartmentMemberships]

    def post(self, request, membership_id):
        membership = DepartmentMembership.objects.filter(
            pk=membership_id,
        ).first()

        if membership is None:
            return Response(
                {"detail": "Department membership not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        remove_department_membership(membership=membership)

        return Response(status=status.HTTP_204_NO_CONTENT)
