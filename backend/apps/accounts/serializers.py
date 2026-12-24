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
                {"confirm_password": ["The new password and confirmation do not match."]}
            )

        if new_password == current_password:
            raise serializers.ValidationError(
                {"new_password": ["The new password must differ from the current password."]}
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
