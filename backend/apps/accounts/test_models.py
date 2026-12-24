import pytest
from django.contrib.auth import get_user_model
from django.core.exceptions import FieldDoesNotExist
from django.db import IntegrityError, transaction

User = get_user_model()


@pytest.mark.django_db
class TestUserModel:
    def test_user_uses_email_as_authentication_identifier(self):
        assert User.USERNAME_FIELD == "email"
        assert User.REQUIRED_FIELDS == []

    def test_username_field_is_not_present(self):
        with pytest.raises(FieldDoesNotExist):
            User._meta.get_field("username")

    def test_email_is_normalized_when_user_is_saved(self):
        user = User(email="  HMS-USER@EXAMPLE.COM  ")
        user.save()

        assert user.email == "hms-user@example.com"

    def test_model_uses_expected_database_table(self):
        assert User._meta.db_table == "accounts_user"

    def test_model_has_email_ordering(self):
        assert User._meta.ordering == ["email"]

    def test_email_field_is_unique(self):
        email_field = User._meta.get_field("email")

        assert email_field.unique is True

    def test_case_insensitive_email_constraint_exists(self):
        constraint_names = {constraint.name for constraint in User._meta.constraints}

        assert "accounts_user_email_ci_unique" in constraint_names

    def test_database_rejects_case_variant_emails_when_save_is_bypassed(self):
        User.objects.create_user(
            email="duplicate@example.com",
            password="Secure-Test-Password-123!",
        )

        with pytest.raises(IntegrityError):
            with transaction.atomic():
                User.objects.bulk_create(
                    [
                        User(
                            email="DUPLICATE@EXAMPLE.COM",
                            password="unused-password",
                        )
                    ]
                )
