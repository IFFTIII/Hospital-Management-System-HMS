import json

from django.middleware.csrf import get_token
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_protect, ensure_csrf_cookie
from drf_spectacular.utils import OpenApiResponse, extend_schema
from rest_framework import serializers, status
from rest_framework.authentication import SessionAuthentication
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .rate_limiter import (
    LoginRateLimiter,
    RateLimitBackendUnavailable,
)
from .serializers import (
    ChangePasswordSerializer,
    LoginSerializer,
)
from .services import (
    InvalidCurrentPasswordError,
    authenticate_user,
    change_user_password,
    logout_user,
)


class HMSSessionAuthentication(SessionAuthentication):
    """
    Use Django session authentication with an explicit
    authentication challenge for unauthenticated API requests.

    This allows DRF to return HTTP 401 instead of HTTP 403
    when authentication is required but no valid session exists.

    SessionAuthentication retains its normal CSRF enforcement.
    """

    def authenticate_header(self, request):
        return "Session"


class UserDataSchemaSerializer(serializers.Serializer):
    """Document the public authenticated-user response."""

    id = serializers.IntegerField()
    email = serializers.EmailField()
    first_name = serializers.CharField(allow_blank=True)
    last_name = serializers.CharField(allow_blank=True)
    is_active = serializers.BooleanField()
    is_staff = serializers.BooleanField()
    is_superuser = serializers.BooleanField()
    groups = serializers.ListField(
        child=serializers.CharField(),
    )
    permissions = serializers.ListField(
        child=serializers.CharField(),
    )


class LoginResponseSchemaSerializer(serializers.Serializer):
    """Document a successful login response."""

    user = UserDataSchemaSerializer()
    csrfToken = serializers.CharField()


class CurrentUserResponseSchemaSerializer(serializers.Serializer):
    """Document the current-user response."""

    user = UserDataSchemaSerializer()


class DetailResponseSchemaSerializer(serializers.Serializer):
    """Document a simple detail response."""

    detail = serializers.CharField()


class CsrfTokenResponseSchemaSerializer(serializers.Serializer):
    """Document the CSRF token response."""

    csrfToken = serializers.CharField()


def serialize_user(user):
    """Return the public authentication data for a user."""

    return {
        "id": user.pk,
        "email": user.email,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "is_active": user.is_active,
        "is_staff": user.is_staff,
        "is_superuser": user.is_superuser,
        "groups": list(
            user.groups.values_list("name", flat=True),
        ),
        "permissions": sorted(
            user.get_all_permissions(),
        ),
    }


def rate_limit_unavailable_response():
    """Return a controlled response when rate limiting is unavailable."""

    return Response(
        {
            "error": {
                "code": "rate_limit_unavailable",
                "message": ("Login is temporarily unavailable. Please try again later."),
            },
        },
        status=status.HTTP_503_SERVICE_UNAVAILABLE,
    )


def parse_json_body(request):
    """
    Parse a JSON request body while preserving the existing error contract.

    Returns the parsed dictionary or a DRF Response containing an error.
    """

    try:
        data = json.loads(request._request.body)
    except (json.JSONDecodeError, UnicodeDecodeError):
        return None, Response(
            {
                "error": {
                    "code": "invalid_json",
                    "message": "The request body must contain valid JSON.",
                },
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    if not isinstance(data, dict):
        return None, Response(
            {
                "error": {
                    "code": "invalid_request",
                    "message": "The request body must be a JSON object.",
                },
            },
            status=status.HTTP_400_BAD_REQUEST,
        )

    return data, None


@method_decorator(ensure_csrf_cookie, name="dispatch")
class CsrfTokenView(APIView):
    """Initialize CSRF protection for the frontend."""

    authentication_classes = []
    permission_classes = [AllowAny]

    @extend_schema(
        responses={
            200: CsrfTokenResponseSchemaSerializer,
        },
        description=("Initialize CSRF protection and return a masked CSRF token."),
    )
    def get(self, request):
        return Response(
            {
                "csrfToken": get_token(request._request),
            },
            status=status.HTTP_200_OK,
        )


@method_decorator(csrf_protect, name="dispatch")
class LoginView(APIView):
    """
    Authenticate a user and establish a Django session.

    Failed authentication attempts are rate-limited by
    client IP and email/IP combination.

    Login fails closed when the rate-limit cache is unavailable.
    """

    authentication_classes = []
    permission_classes = [AllowAny]

    @extend_schema(
        request=LoginSerializer,
        responses={
            200: LoginResponseSchemaSerializer,
            400: OpenApiResponse(
                description="Invalid JSON or validation error.",
            ),
            401: OpenApiResponse(
                description="Invalid email or password.",
            ),
            403: OpenApiResponse(
                description="CSRF verification failed.",
            ),
            429: OpenApiResponse(
                description="Login rate limit exceeded.",
            ),
            503: OpenApiResponse(
                description="Login rate-limiting service unavailable.",
            ),
        },
        description=(
            "Authenticate using email and password. "
            "A successful request establishes a server-side session."
        ),
    )
    def post(self, request):
        django_request = request._request

        data, error_response = parse_json_body(request)

        if error_response is not None:
            return error_response

        serializer = LoginSerializer(data=data)

        if not serializer.is_valid():
            return Response(
                {
                    "error": {
                        "code": "validation_error",
                        "message": "The submitted data is invalid.",
                        "details": serializer.errors,
                    },
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        email = serializer.validated_data["email"]
        password = serializer.validated_data["password"]
        ip_address = django_request.META.get(
            "REMOTE_ADDR",
            "unknown",
        )

        rate_limiter = LoginRateLimiter()

        try:
            if rate_limiter.is_limited(email, ip_address):
                retry_after = rate_limiter.get_retry_after(
                    email,
                    ip_address,
                )

                response = Response(
                    {
                        "error": {
                            "code": "rate_limit_exceeded",
                            "message": ("Too many login attempts. Please try again later."),
                        },
                    },
                    status=status.HTTP_429_TOO_MANY_REQUESTS,
                )

                response["Retry-After"] = str(
                    max(1, retry_after),
                )

                return response

        except RateLimitBackendUnavailable:
            return rate_limit_unavailable_response()

        user = authenticate_user(
            request=django_request,
            email=email,
            password=password,
        )

        if user is None:
            try:
                rate_limiter.record_failure(
                    email,
                    ip_address,
                )
            except RateLimitBackendUnavailable:
                return rate_limit_unavailable_response()

            return Response(
                {
                    "error": {
                        "code": "authentication_failed",
                        "message": "Invalid email or password.",
                    },
                },
                status=status.HTTP_401_UNAUTHORIZED,
            )

        try:
            rate_limiter.reset(
                email,
                ip_address,
            )
        except RateLimitBackendUnavailable:
            logout_user(request=django_request)

            return rate_limit_unavailable_response()

        return Response(
            {
                "user": serialize_user(user),
                "csrfToken": get_token(django_request),
            },
            status=status.HTTP_200_OK,
        )


@method_decorator(csrf_protect, name="dispatch")
class LogoutView(APIView):
    """Invalidate the current user's session."""

    permission_classes = [AllowAny]

    @extend_schema(
        responses={
            200: DetailResponseSchemaSerializer,
            403: OpenApiResponse(
                description="CSRF verification failed.",
            ),
        },
        description=("Invalidate the current session. Anonymous requests are also accepted."),
    )
    def post(self, request):
        logout_user(
            request=request._request,
        )

        return Response(
            {
                "detail": "Successfully logged out.",
            },
            status=status.HTTP_200_OK,
        )


@method_decorator(csrf_protect, name="dispatch")
class ChangePasswordView(APIView):
    """Change the authenticated user's password."""

    authentication_classes = [HMSSessionAuthentication]
    permission_classes = [IsAuthenticated]

    @extend_schema(
        request=ChangePasswordSerializer,
        responses={
            200: DetailResponseSchemaSerializer,
            400: OpenApiResponse(
                description=("Password validation failed or current password is incorrect."),
            ),
            401: OpenApiResponse(
                description="Authentication is required.",
            ),
            403: OpenApiResponse(
                description="CSRF verification failed.",
            ),
        },
        description=(
            "Change the authenticated user's password. "
            "The current session and other existing sessions are invalidated."
        ),
    )
    def post(self, request):
        django_request = request._request

        data, error_response = parse_json_body(request)

        if error_response is not None:
            return error_response

        serializer = ChangePasswordSerializer(
            data=data,
            context={
                "request": request,
            },
        )

        if not serializer.is_valid():
            return Response(
                {
                    "error": {
                        "code": "validation_error",
                        "message": "The submitted data is invalid.",
                        "details": serializer.errors,
                    },
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            change_user_password(
                request=django_request,
                user=request.user,
                current_password=serializer.validated_data["current_password"],
                new_password=serializer.validated_data["new_password"],
            )
        except InvalidCurrentPasswordError:
            return Response(
                {
                    "error": {
                        "code": "invalid_current_password",
                        "message": "The current password is incorrect.",
                        "details": {
                            "current_password": [
                                "The current password is incorrect.",
                            ],
                        },
                    },
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            {
                "detail": "Password changed successfully. Please log in again.",
            },
            status=status.HTTP_200_OK,
        )


class CurrentUserView(APIView):
    """Return the currently authenticated user's information."""

    authentication_classes = [HMSSessionAuthentication]
    permission_classes = [IsAuthenticated]

    @extend_schema(
        responses={
            200: CurrentUserResponseSchemaSerializer,
            401: OpenApiResponse(
                description="Authentication is required.",
            ),
        },
        description="Return the currently authenticated user's information.",
    )
    def get(self, request):
        return Response(
            {
                "user": serialize_user(request.user),
            },
            status=status.HTTP_200_OK,
        )
