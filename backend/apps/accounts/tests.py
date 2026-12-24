import pytest
from django.contrib.auth import get_user_model
from django.db import IntegrityError, transaction

User = get_user_model()


@pytest.mark.django_db
class TestUserManager:
    def test_create_user_normalizes_email(self):
        user = User.objects.create_user(
            email="  HMS-USER@EXAMPLE.COM  ",
            password="Secure-Test-Password-123!",
        )
        assert user.email == "hms-user@example.com"

    def test_create_user_hashes_password(self):
        password = "Secure-Test-Password-123!"
        user = User.objects.create_user(
            email="user@example.com",
            password=password,
        )
        assert user.password != password
        assert user.check_password(password)

    def test_create_user_uses_default_privileges(self):
        user = User.objects.create_user(
            email="user@example.com",
            password="Secure-Test-Password-123!",
        )
        assert user.is_active is True
        assert user.is_staff is False
        assert user.is_superuser is False

    def test_create_user_with_none_password(self):
        user = User.objects.create_user(
            email="user@example.com",
            password=None,
        )
        assert user.has_usable_password() is False

    def test_create_user_rejects_empty_password(self):
        with pytest.raises(
            ValueError,
            match="Password cannot be an empty string",
        ):
            User.objects.create_user(
                email="user@example.com",
                password="",
            )

    def test_create_user_rejects_empty_email(self):
        with pytest.raises(
            ValueError,
            match="email address must be provided",
        ):
            User.objects.create_user(
                email="",
                password="Secure-Test-Password-123!",
            )

    def test_create_user_rejects_staff_privilege(self):
        with pytest.raises(
            ValueError,
            match="Regular users cannot be staff",
        ):
            User.objects.create_user(
                email="user@example.com",
                password="Secure-Test-Password-123!",
                is_staff=True,
            )

    def test_create_user_rejects_superuser_privilege(self):
        with pytest.raises(
            ValueError,
            match="Regular users cannot be superusers",
        ):
            User.objects.create_user(
                email="user@example.com",
                password="Secure-Test-Password-123!",
                is_superuser=True,
            )

    def test_create_superuser_uses_superuser_privileges(self):
        user = User.objects.create_superuser(
            email="admin@example.com",
            password="Secure-Test-Password-123!",
        )
        assert user.is_active is True
        assert user.is_staff is True
        assert user.is_superuser is True

    def test_create_superuser_rejects_invalid_privileges(self):
        with pytest.raises(
            ValueError,
            match="A superuser must have is_staff=True",
        ):
            User.objects.create_superuser(
                email="admin@example.com",
                password="Secure-Test-Password-123!",
                is_staff=False,
            )

        with pytest.raises(
            ValueError,
            match="A superuser must have is_superuser=True",
        ):
            User.objects.create_superuser(
                email="admin@example.com",
                password="Secure-Test-Password-123!",
                is_superuser=False,
            )

    def test_create_user_rejects_case_insensitive_duplicate_email(self):
        User.objects.create_user(
            email="duplicate@example.com",
            password="Secure-Test-Password-123!",
        )
        with pytest.raises(IntegrityError):
            with transaction.atomic():
                User.objects.create_user(
                    email="DUPLICATE@EXAMPLE.COM",
                    password="Another-Secure-Password-123!",
                )
