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
    PasswordResetRateLimiter,
    RateLimitBackendUnavailable,
    SignupRateLimiter,
)
from .serializers import (
    ChangePasswordSerializer,
    ForgotPasswordSerializer,
    InitialSetupSerializer,
    LoginSerializer,
    PatientSignupSerializer,
    ResetPasswordSerializer,
)
from .services import (
    InitialSetupAlreadyCompletedError,
    InvalidBootstrapSecretError,
    InvalidCurrentPasswordError,
    InvalidPasswordResetTokenError,
    SignupEmailAlreadyExistsError,
    authenticate_user,
    change_user_password,
    create_initial_superuser,
    create_patient_account,
    get_password_reset_user,
    is_initial_setup_available,
    logout_user,
    request_password_reset,
    reset_user_password,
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


class InitialSetupAvailabilitySchemaSerializer(serializers.Serializer):
    """Document whether initial administrator setup is available."""

    available = serializers.BooleanField()


class InitialSetupResponseSchemaSerializer(serializers.Serializer):
    """Document a successful initial administrator setup response."""

    detail = serializers.CharField()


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


def rate_limit_unavailable_response(
    message="Login is temporarily unavailable. Please try again later.",
):
    """Return a controlled response when rate limiting is unavailable."""

    return Response(
        {
            "error": {
                "code": "rate_limit_unavailable",
                "message": message,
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
        description="Initialize CSRF protection and return a masked CSRF token.",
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
class SignupView(APIView):
    """
    Register a public patient/customer account.

    Signup is available without authentication but requires CSRF
    verification and is rate-limited by client IP.

    New accounts receive no staff or administrator privileges.
    Registration does not create a clinical patient record
    or automatically authenticate the new user.
    """

    authentication_classes = []
    permission_classes = [AllowAny]

    @extend_schema(
        request=PatientSignupSerializer,
        responses={
            201: DetailResponseSchemaSerializer,
            400: OpenApiResponse(
                description="Invalid JSON or validation error.",
            ),
            403: OpenApiResponse(
                description="CSRF verification failed.",
            ),
            409: OpenApiResponse(
                description="An account with this email already exists.",
            ),
            429: OpenApiResponse(
                description="Signup rate limit exceeded.",
            ),
            503: OpenApiResponse(
                description="Signup rate-limiting service unavailable.",
            ),
        },
        description=(
            "Register a standard patient/customer account. "
            "The user must log in separately after registration."
        ),
    )
    def post(self, request):
        django_request = request._request
        ip_address = django_request.META.get(
            "REMOTE_ADDR",
            "unknown",
        )

        rate_limiter = SignupRateLimiter()

        try:
            if rate_limiter.is_limited(ip_address):
                retry_after = rate_limiter.get_retry_after(
                    ip_address,
                )

                response = Response(
                    {
                        "error": {
                            "code": "rate_limit_exceeded",
                            "message": ("Too many signup attempts. Please try again later."),
                        },
                    },
                    status=status.HTTP_429_TOO_MANY_REQUESTS,
                )

                response["Retry-After"] = str(
                    max(1, retry_after),
                )

                return response

            # Count every signup submission, including invalid payloads.
            rate_limiter.record_attempt(ip_address)

        except RateLimitBackendUnavailable:
            return rate_limit_unavailable_response(
                "Signup is temporarily unavailable. Please try again later.",
            )

        data, error_response = parse_json_body(request)

        if error_response is not None:
            return error_response

        serializer = PatientSignupSerializer(data=data)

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

        validated_data = serializer.validated_data

        try:
            create_patient_account(
                email=validated_data["email"],
                password=validated_data["password"],
                first_name=validated_data["first_name"],
                last_name=validated_data["last_name"],
            )
        except SignupEmailAlreadyExistsError:
            return Response(
                {
                    "error": {
                        "code": "email_already_registered",
                        "message": ("An account with this email address already exists."),
                    },
                },
                status=status.HTTP_409_CONFLICT,
            )

        return Response(
            {
                "detail": "Account created successfully. Please log in.",
            },
            status=status.HTTP_201_CREATED,
        )


@method_decorator(csrf_protect, name="dispatch")
class ForgotPasswordView(APIView):
    """
    Request a password-reset email.

    The response is identical whether or not an account exists.
    Requests are rate-limited by client IP and normalized email.
    """

    authentication_classes = []
    permission_classes = [AllowAny]

    @extend_schema(
        request=ForgotPasswordSerializer,
        responses={
            200: DetailResponseSchemaSerializer,
            400: OpenApiResponse(
                description="Invalid JSON or validation error.",
            ),
            403: OpenApiResponse(
                description="CSRF verification failed.",
            ),
            429: OpenApiResponse(
                description="Password-reset request rate limit exceeded.",
            ),
            503: OpenApiResponse(
                description="Password-reset rate-limiting service unavailable.",
            ),
        },
        description=(
            "Request a password-reset email. The response does not reveal "
            "whether an account exists for the submitted email address."
        ),
    )
    def post(self, request):
        django_request = request._request

        data, error_response = parse_json_body(request)

        if error_response is not None:
            return error_response

        serializer = ForgotPasswordSerializer(data=data)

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
        ip_address = django_request.META.get(
            "REMOTE_ADDR",
            "unknown",
        )

        rate_limiter = PasswordResetRateLimiter()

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
                            "message": (
                                "Too many password-reset requests. Please try again later."
                            ),
                        },
                    },
                    status=status.HTTP_429_TOO_MANY_REQUESTS,
                )

                response["Retry-After"] = str(
                    max(1, retry_after),
                )

                return response

            # Count every valid email submission, regardless of account existence.
            rate_limiter.record_attempt(
                email,
                ip_address,
            )

        except RateLimitBackendUnavailable:
            return rate_limit_unavailable_response(
                "Password reset is temporarily unavailable. Please try again later.",
            )

        request_password_reset(email=email)

        return Response(
            {
                "detail": (
                    "If an account exists for this email address, "
                    "a password-reset link has been sent."
                ),
            },
            status=status.HTTP_200_OK,
        )


@method_decorator(csrf_protect, name="dispatch")
class ResetPasswordView(APIView):
    """
    Reset a user's password using a valid, single-use reset token.

    The token is verified before password validation and is checked
    again by the service during the password update.
    """

    authentication_classes = []
    permission_classes = [AllowAny]

    @extend_schema(
        request=ResetPasswordSerializer,
        responses={
            200: DetailResponseSchemaSerializer,
            400: OpenApiResponse(
                description=("Invalid or expired token, or password validation error."),
            ),
            403: OpenApiResponse(
                description="CSRF verification failed.",
            ),
        },
        description=(
            "Reset a password using the UID and token received by email. "
            "The token is not returned by this endpoint."
        ),
    )
    def post(self, request):
        data, error_response = parse_json_body(request)

        if error_response is not None:
            return error_response

        uid = data.get("uid")
        token = data.get("token")

        if not isinstance(uid, str) or not isinstance(token, str):
            return self.invalid_token_response()

        try:
            # IMPORTANT: Pass keyword arguments because the service
            # function has a keyword-only signature.
            user = get_password_reset_user(
                uid=uid,
                token=token,
            )
        except InvalidPasswordResetTokenError:
            return self.invalid_token_response()

        serializer = ResetPasswordSerializer(
            data=data,
            context={
                "user": user,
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
            reset_user_password(
                uid=uid,
                token=token,
                new_password=serializer.validated_data["new_password"],
            )
        except InvalidPasswordResetTokenError:
            return self.invalid_token_response()

        return Response(
            {
                "detail": ("Password reset successfully. Please log in with your new password."),
            },
            status=status.HTTP_200_OK,
        )

    @staticmethod
    def invalid_token_response():
        """Return a generic response for invalid, expired, or reused tokens."""

        return Response(
            {
                "error": {
                    "code": "invalid_or_expired_reset_token",
                    "message": (
                        "This password-reset link is invalid or has expired. "
                        "Please request a new password-reset link."
                    ),
                },
            },
            status=status.HTTP_400_BAD_REQUEST,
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


@method_decorator(csrf_protect, name="dispatch")
class InitialSetupView(APIView):
    """
    Check and perform the one-time initial Super Admin setup.

    Setup availability is public information. The creation service
    independently enforces the one-time restriction under a database lock.
    """

    authentication_classes = []
    permission_classes = [AllowAny]

    @extend_schema(
        responses={
            200: InitialSetupAvailabilitySchemaSerializer,
        },
        description=(
            "Return whether the first HMS administrator can be created. "
            "This endpoint does not reserve setup availability."
        ),
    )
    def get(self, request):
        return Response(
            {
                "available": is_initial_setup_available(),
            },
            status=status.HTTP_200_OK,
        )

    @extend_schema(
        request=InitialSetupSerializer,
        responses={
            201: InitialSetupResponseSchemaSerializer,
            400: OpenApiResponse(
                description=("Invalid JSON, validation error, or invalid bootstrap secret."),
            ),
            403: OpenApiResponse(
                description="CSRF verification failed.",
            ),
            409: OpenApiResponse(
                description=("Initial administrator setup has already been completed."),
            ),
        },
        description=(
            "Create the first HMS Super Admin. This operation is available "
            "only while the user table is empty and requires the installation "
            "bootstrap secret."
        ),
    )
    def post(self, request):
        data, error_response = parse_json_body(request)

        if error_response is not None:
            return error_response

        serializer = InitialSetupSerializer(data=data)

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

        validated_data = serializer.validated_data

        try:
            create_initial_superuser(
                email=validated_data["email"],
                password=validated_data["password"],
                first_name=validated_data["first_name"],
                last_name=validated_data["last_name"],
                bootstrap_secret=validated_data["bootstrap_secret"],
            )
        except InvalidBootstrapSecretError:
            return Response(
                {
                    "error": {
                        "code": "invalid_bootstrap_secret",
                        "message": ("The installation bootstrap secret is invalid."),
                    },
                },
                status=status.HTTP_400_BAD_REQUEST,
            )
        except InitialSetupAlreadyCompletedError:
            return Response(
                {
                    "error": {
                        "code": "initial_setup_completed",
                        "message": ("Initial administrator setup has already been completed."),
                    },
                },
                status=status.HTTP_409_CONFLICT,
            )

        return Response(
            {
                "detail": (
                    "Initial administrator created successfully. "
                    "Please log in with your new credentials."
                ),
            },
            status=status.HTTP_201_CREATED,
        )
