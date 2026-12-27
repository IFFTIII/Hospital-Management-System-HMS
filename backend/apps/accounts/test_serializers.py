import pytest
from django.test import override_settings

from apps.accounts.serializers import (
    ChangePasswordSerializer,
    InitialSetupSerializer,
    LoginSerializer,
)


class TestLoginSerializer:
    def test_valid_credentials_are_accepted(self):
        serializer = LoginSerializer(
            data={
                "email": "user@example.com",
                "password": "StrongPassword123!",
            }
        )

        assert serializer.is_valid()
        assert serializer.validated_data == {
            "email": "user@example.com",
            "password": "StrongPassword123!",
        }

    def test_email_is_normalized_to_lowercase(self):
        serializer = LoginSerializer(
            data={
                "email": "  USER@EXAMPLE.COM  ",
                "password": "StrongPassword123!",
            }
        )

        assert serializer.is_valid()
        assert serializer.validated_data["email"] == "user@example.com"

    def test_password_whitespace_is_preserved(self):
        password = "  Strong Password  "

        serializer = LoginSerializer(
            data={
                "email": "user@example.com",
                "password": password,
            }
        )

        assert serializer.is_valid()
        assert serializer.validated_data["password"] == password

    @pytest.mark.parametrize(
        "data",
        [
            {
                "password": "StrongPassword123!",
            },
            {
                "email": "user@example.com",
            },
            {},
        ],
    )
    def test_required_fields_are_enforced(self, data):
        serializer = LoginSerializer(data=data)

        assert not serializer.is_valid()

    def test_invalid_email_is_rejected(self):
        serializer = LoginSerializer(
            data={
                "email": "not-an-email",
                "password": "StrongPassword123!",
            }
        )

        assert not serializer.is_valid()
        assert "email" in serializer.errors

    def test_empty_password_is_rejected(self):
        serializer = LoginSerializer(
            data={
                "email": "user@example.com",
                "password": "",
            }
        )

        assert not serializer.is_valid()
        assert "password" in serializer.errors


class TestChangePasswordSerializer:
    @staticmethod
    def valid_data():
        return {
            "current_password": "CurrentPassword123!",
            "new_password": "NewStrongPassword456!",
            "confirm_password": "NewStrongPassword456!",
        }

    def test_valid_password_change_data_is_accepted(self):
        serializer = ChangePasswordSerializer(
            data=self.valid_data(),
        )

        assert serializer.is_valid()
        assert serializer.validated_data == self.valid_data()

    @pytest.mark.parametrize(
        "field",
        [
            "current_password",
            "new_password",
            "confirm_password",
        ],
    )
    def test_required_fields_are_enforced(self, field):
        data = self.valid_data()
        data.pop(field)

        serializer = ChangePasswordSerializer(data=data)

        assert not serializer.is_valid()
        assert field in serializer.errors

    def test_empty_password_is_rejected(self):
        data = self.valid_data()
        data["current_password"] = ""

        serializer = ChangePasswordSerializer(data=data)

        assert not serializer.is_valid()
        assert "current_password" in serializer.errors

    def test_mismatched_password_confirmation_is_rejected(self):
        data = self.valid_data()
        data["confirm_password"] = "DifferentPassword789!"

        serializer = ChangePasswordSerializer(data=data)

        assert not serializer.is_valid()
        assert "confirm_password" in serializer.errors

    def test_new_password_must_differ_from_current_password(self):
        data = self.valid_data()
        data["new_password"] = data["current_password"]
        data["confirm_password"] = data["current_password"]

        serializer = ChangePasswordSerializer(data=data)

        assert not serializer.is_valid()
        assert "new_password" in serializer.errors

    @override_settings(
        AUTH_PASSWORD_VALIDATORS=[
            {
                "NAME": ("django.contrib.auth.password_validation.MinimumLengthValidator"),
                "OPTIONS": {"min_length": 12},
            },
        ]
    )
    def test_django_password_policy_is_enforced(self):
        data = self.valid_data()
        data["new_password"] = "Short123!"
        data["confirm_password"] = "Short123!"

        serializer = ChangePasswordSerializer(data=data)

        assert not serializer.is_valid()
        assert "new_password" in serializer.errors

    def test_password_validation_receives_request_user(self):
        class Request:
            user = object()

        serializer = ChangePasswordSerializer(
            data=self.valid_data(),
            context={"request": Request()},
        )

        assert serializer.is_valid()


class TestInitialSetupSerializer:
    @pytest.fixture(autouse=True)
    def configure_bootstrap_secret(self, settings):
        settings.HMS_BOOTSTRAP_SECRET = "test-installation-secret"

    @staticmethod
    def valid_data():
        return {
            "first_name": "Initial",
            "last_name": "Administrator",
            "email": "admin@example.com",
            "bootstrap_secret": "test-installation-secret",
            "password": "StrongAdminPassword123!",
            "confirm_password": "StrongAdminPassword123!",
        }

    def test_valid_initial_setup_data_is_accepted(self):
        serializer = InitialSetupSerializer(data=self.valid_data())

        assert serializer.is_valid(), serializer.errors

    def test_email_is_normalized_to_lowercase(self):
        data = self.valid_data()
        data["email"] = "  ADMIN@EXAMPLE.COM  "

        serializer = InitialSetupSerializer(data=data)

        assert serializer.is_valid(), serializer.errors
        assert serializer.validated_data["email"] == "admin@example.com"

    @pytest.mark.parametrize(
        "field",
        [
            "first_name",
            "last_name",
            "email",
            "bootstrap_secret",
            "password",
            "confirm_password",
        ],
    )
    def test_required_fields_are_enforced(self, field):
        data = self.valid_data()
        data.pop(field)

        serializer = InitialSetupSerializer(data=data)

        assert not serializer.is_valid()
        assert field in serializer.errors

    def test_invalid_email_is_rejected(self):
        data = self.valid_data()
        data["email"] = "not-an-email"

        serializer = InitialSetupSerializer(data=data)

        assert not serializer.is_valid()
        assert "email" in serializer.errors

    def test_incorrect_bootstrap_secret_is_rejected(self):
        data = self.valid_data()
        data["bootstrap_secret"] = "incorrect-installation-secret"

        serializer = InitialSetupSerializer(data=data)

        assert not serializer.is_valid()
        assert "bootstrap_secret" in serializer.errors

    def test_empty_bootstrap_secret_is_rejected(self):
        data = self.valid_data()
        data["bootstrap_secret"] = ""

        serializer = InitialSetupSerializer(data=data)

        assert not serializer.is_valid()
        assert "bootstrap_secret" in serializer.errors

    @override_settings(HMS_BOOTSTRAP_SECRET="")
    def test_missing_server_bootstrap_configuration_is_rejected(self):
        serializer = InitialSetupSerializer(data=self.valid_data())

        assert not serializer.is_valid()
        assert "bootstrap_secret" in serializer.errors

    def test_password_confirmation_must_match(self):
        data = self.valid_data()
        data["confirm_password"] = "DifferentPassword456!"

        serializer = InitialSetupSerializer(data=data)

        assert not serializer.is_valid()
        assert "confirm_password" in serializer.errors

    @override_settings(
        AUTH_PASSWORD_VALIDATORS=[
            {
                "NAME": ("django.contrib.auth.password_validation.MinimumLengthValidator"),
                "OPTIONS": {"min_length": 12},
            },
        ]
    )
    def test_django_password_policy_is_enforced(self):
        data = self.valid_data()
        data["password"] = "Short123!"
        data["confirm_password"] = "Short123!"

        serializer = InitialSetupSerializer(data=data)

        assert not serializer.is_valid()
        assert "password" in serializer.errors
