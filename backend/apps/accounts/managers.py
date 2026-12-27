from django.contrib.auth.base_user import BaseUserManager


class UserManager(BaseUserManager):
    """
    Manager for the HMS custom user model.

    Email addresses are used as the authentication identifier.
    Email addresses are normalized to lowercase.
    """

    use_in_migrations = True

    @staticmethod
    def normalize_user_email(email):
        if not email or not email.strip():
            raise ValueError("An email address must be provided.")

        return email.strip().lower()

    def _create_user(self, email, password, **extra_fields):
        email = self.normalize_user_email(email)

        if password == "":
            raise ValueError("Password cannot be an empty string.")

        user = self.model(
            email=email,
            **extra_fields,
        )

        user.set_password(password)
        user.save(using=self._db)

        return user

    def create_user(self, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", False)
        extra_fields.setdefault("is_superuser", False)
        extra_fields.setdefault("is_active", True)

        if extra_fields.get("is_staff") is not False:
            raise ValueError("Regular users cannot be staff administrators.")

        if extra_fields.get("is_superuser") is not False:
            raise ValueError("Regular users cannot be superusers.")

        return self._create_user(
            email=email,
            password=password,
            **extra_fields,
        )

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("is_staff", True)
        extra_fields.setdefault("is_superuser", True)
        extra_fields.setdefault("is_active", True)

        if extra_fields.get("is_staff") is not True:
            raise ValueError("A superuser must have is_staff=True.")

        if extra_fields.get("is_superuser") is not True:
            raise ValueError("A superuser must have is_superuser=True.")

        return self._create_user(
            email=email,
            password=password,
            **extra_fields,
        )
