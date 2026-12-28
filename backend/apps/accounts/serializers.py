import secrets

from django.conf import settings
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import serializers


class LoginSerializer(serializers.Serializer):
    """
    Validate login credentials.

    Email addresses are normalized to lowercase.
    Passwords are preserved exactly as submitted.
    """

    email = serializers.EmailField(
        required=True,
        max_length=254,
    )

    password = serializers.CharField(
        required=True,
        write_only=True,
        trim_whitespace=False,
        allow_blank=False,
    )

    def validate_email(self, value):
        return value.strip().lower()


class ChangePasswordSerializer(serializers.Serializer):
    """
    Validate an authenticated user's password change request.

    Password policy validation is delegated to Django's configured
    password validators.
    """

    current_password = serializers.CharField(
        required=True,
        write_only=True,
        trim_whitespace=False,
        allow_blank=False,
    )

    new_password = serializers.CharField(
        required=True,
        write_only=True,
        trim_whitespace=False,
        allow_blank=False,
    )

    confirm_password = serializers.CharField(
        required=True,
        write_only=True,
        trim_whitespace=False,
        allow_blank=False,
    )

    def validate(self, attrs):
        new_password = attrs["new_password"]
        confirm_password = attrs["confirm_password"]
        current_password = attrs["current_password"]

        if new_password != confirm_password:
            raise serializers.ValidationError(
                {
                    "confirm_password": [
                        "The new password and confirmation do not match.",
                    ],
                }
            )

        if new_password == current_password:
            raise serializers.ValidationError(
                {
                    "new_password": [
                        "The new password must differ from the current password.",
                    ],
                }
            )

        request = self.context.get("request")
        user = getattr(request, "user", None)

        try:
            validate_password(
                new_password,
                user=user,
            )
        except DjangoValidationError as exc:
            raise serializers.ValidationError(
                {
                    "new_password": exc.messages,
                }
            ) from exc

        return attrs


class ForgotPasswordSerializer(serializers.Serializer):
    """
    Validate a password-reset request.

    Email addresses are normalized before the service processes them.
    Account existence must never be disclosed by the API response.
    """

    email = serializers.EmailField(
        required=True,
        max_length=254,
    )

    def validate_email(self, value):
        return value.strip().lower()


class ResetPasswordSerializer(serializers.Serializer):
    """
    Validate a password-reset submission.

    The backend service must verify the encoded user ID and reset token
    before constructing this serializer. The verified user must be
    supplied through serializer context.

    Token validity and single-use enforcement belong to the service.
    """

    uid = serializers.CharField(
        required=True,
        write_only=True,
        max_length=64,
        trim_whitespace=False,
        allow_blank=False,
    )

    token = serializers.CharField(
        required=True,
        write_only=True,
        max_length=256,
        trim_whitespace=False,
        allow_blank=False,
    )

    new_password = serializers.CharField(
        required=True,
        write_only=True,
        trim_whitespace=False,
        allow_blank=False,
    )

    confirm_password = serializers.CharField(
        required=True,
        write_only=True,
        trim_whitespace=False,
        allow_blank=False,
    )

    def validate(self, attrs):
        new_password = attrs["new_password"]
        confirm_password = attrs["confirm_password"]

        if new_password != confirm_password:
            raise serializers.ValidationError(
                {
                    "confirm_password": [
                        "The new password and confirmation do not match.",
                    ],
                }
            )

        user = self.context.get("user")

        if user is None or not getattr(user, "is_authenticated", False):
            raise serializers.ValidationError(
                {
                    "token": [
                        "The password-reset request could not be validated.",
                    ],
                }
            )

        try:
            validate_password(
                new_password,
                user=user,
            )
        except DjangoValidationError as exc:
            raise serializers.ValidationError(
                {
                    "new_password": exc.messages,
                }
            ) from exc

        return attrs


class InitialSetupSerializer(serializers.Serializer):
    """
    Validate the initial HMS Super Admin registration.

    A separate installation bootstrap secret is mandatory.
    Privilege fields are intentionally not accepted from clients.
    Superuser privileges are assigned exclusively by the backend service.
    """

    first_name = serializers.CharField(
        required=True,
        max_length=150,
    )

    last_name = serializers.CharField(
        required=True,
        max_length=150,
    )

    email = serializers.EmailField(
        required=True,
        max_length=254,
    )

    bootstrap_secret = serializers.CharField(
        required=True,
        write_only=True,
        trim_whitespace=False,
        allow_blank=False,
    )

    password = serializers.CharField(
        required=True,
        write_only=True,
        trim_whitespace=False,
        allow_blank=False,
    )

    confirm_password = serializers.CharField(
        required=True,
        write_only=True,
        trim_whitespace=False,
        allow_blank=False,
    )

    def validate_email(self, value):
        return value.strip().lower()

    def validate(self, attrs):
        configured_secret = settings.HMS_BOOTSTRAP_SECRET
        submitted_secret = attrs["bootstrap_secret"]

        if not configured_secret or not secrets.compare_digest(
            submitted_secret,
            configured_secret,
        ):
            raise serializers.ValidationError(
                {
                    "bootstrap_secret": [
                        "The installation bootstrap secret is invalid.",
                    ],
                }
            )

        password = attrs["password"]
        confirm_password = attrs["confirm_password"]

        if password != confirm_password:
            raise serializers.ValidationError(
                {
                    "confirm_password": [
                        "The password and confirmation do not match.",
                    ],
                }
            )

        User = get_user_model()

        candidate_user = User(
            email=attrs["email"],
            first_name=attrs["first_name"],
            last_name=attrs["last_name"],
        )

        try:
            validate_password(
                password,
                user=candidate_user,
            )
        except DjangoValidationError as exc:
            raise serializers.ValidationError(
                {
                    "password": exc.messages,
                }
            ) from exc

        return attrs


class PatientSignupSerializer(serializers.Serializer):
    """
    Validate public patient/customer account registration.

    Public registration creates an ordinary user account only.
    Staff and administrator privileges are never accepted from clients.

    Clinical patient records and medical identifiers are managed
    separately by the patient domain.
    """

    first_name = serializers.CharField(
        required=True,
        max_length=150,
    )

    last_name = serializers.CharField(
        required=True,
        max_length=150,
    )

    email = serializers.EmailField(
        required=True,
        max_length=254,
    )

    password = serializers.CharField(
        required=True,
        write_only=True,
        trim_whitespace=False,
        allow_blank=False,
    )

    confirm_password = serializers.CharField(
        required=True,
        write_only=True,
        trim_whitespace=False,
        allow_blank=False,
    )

    def validate_email(self, value):
        return value.strip().lower()

    def validate(self, attrs):
        password = attrs["password"]
        confirm_password = attrs["confirm_password"]

        if password != confirm_password:
            raise serializers.ValidationError(
                {
                    "confirm_password": [
                        "The password and confirmation do not match.",
                    ],
                }
            )

        User = get_user_model()

        candidate_user = User(
            email=attrs["email"],
            first_name=attrs["first_name"],
            last_name=attrs["last_name"],
        )

        try:
            validate_password(
                password,
                user=candidate_user,
            )
        except DjangoValidationError as exc:
            raise serializers.ValidationError(
                {
                    "password": exc.messages,
                }
            ) from exc

        return attrs
