import secrets

from django.conf import settings
from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.password_validation import validate_password
from django.db import IntegrityError, connection, transaction


class InvalidCurrentPasswordError(Exception):
    """Raised when the supplied current password is incorrect."""


class InitialSetupAlreadyCompletedError(Exception):
    """Raised when initial administrator setup has already been completed."""


class InvalidBootstrapSecretError(Exception):
    """Raised when the installation bootstrap secret is invalid or unavailable."""


class SignupEmailAlreadyExistsError(Exception):
    """Raised when a patient account email address is already registered."""


def authenticate_user(*, request, email, password):
    """Authenticate a user and establish a Django session."""

    user = authenticate(
        request=request,
        username=email,
        password=password,
    )

    if user is None or not user.is_active:
        return None

    login(request, user)

    return user


def logout_user(*, request):
    """Invalidate the current Django session."""

    logout(request)


def is_initial_setup_available():
    """Return whether the initial administrator can still be created."""

    User = get_user_model()

    return not User.objects.exists()


@transaction.atomic
def create_initial_superuser(
    *,
    email,
    password,
    first_name,
    last_name,
    bootstrap_secret,
):
    """
    Create the first HMS administrator.

    The bootstrap secret is independently verified here so that
    callers cannot bypass installation security by skipping the
    request serializer.

    PostgreSQL advisory locking prevents concurrent initial setup.
    """

    configured_secret = settings.HMS_BOOTSTRAP_SECRET

    if (
        not configured_secret
        or not isinstance(bootstrap_secret, str)
        or not secrets.compare_digest(
            bootstrap_secret,
            configured_secret,
        )
    ):
        raise InvalidBootstrapSecretError(
            "The installation bootstrap secret is invalid or unavailable.",
        )

    if connection.vendor != "postgresql":
        raise RuntimeError(
            "Initial administrator setup requires PostgreSQL.",
        )

    User = get_user_model()

    with connection.cursor() as cursor:
        cursor.execute(
            "SELECT pg_advisory_xact_lock(%s)",
            [2026122601],
        )

    if User.objects.exists():
        raise InitialSetupAlreadyCompletedError(
            "Initial administrator setup has already been completed.",
        )

    candidate_user = User(
        email=email,
        first_name=first_name,
        last_name=last_name,
    )

    validate_password(
        password,
        user=candidate_user,
    )

    return User.objects.create_superuser(
        email=email,
        password=password,
        first_name=first_name,
        last_name=last_name,
    )


@transaction.atomic
def create_patient_account(
    *,
    email,
    password,
    first_name,
    last_name,
):
    """Create a standard patient/customer account without staff privileges."""

    User = get_user_model()

    normalized_email = email.strip().lower()

    if User.objects.filter(email__iexact=normalized_email).exists():
        raise SignupEmailAlreadyExistsError(
            "An account with this email address already exists.",
        )

    candidate_user = User(
        email=normalized_email,
        first_name=first_name,
        last_name=last_name,
    )

    validate_password(
        password,
        user=candidate_user,
    )

    try:
        with transaction.atomic():
            return User.objects.create_user(
                email=normalized_email,
                password=password,
                first_name=first_name,
                last_name=last_name,
                is_staff=False,
                is_superuser=False,
            )
    except IntegrityError as error:
        if User.objects.filter(email__iexact=normalized_email).exists():
            raise SignupEmailAlreadyExistsError(
                "An account with this email address already exists.",
            ) from error

        raise


@transaction.atomic
def change_user_password(
    *,
    request,
    user,
    current_password,
    new_password,
):
    """Change a user's password and invalidate existing sessions."""

    User = get_user_model()

    locked_user = User.objects.select_for_update().get(
        pk=user.pk,
    )

    if not locked_user.check_password(current_password):
        raise InvalidCurrentPasswordError(
            "The current password is incorrect.",
        )

    validate_password(
        new_password,
        user=locked_user,
    )

    locked_user.set_password(new_password)
    locked_user.save(
        update_fields=["password"],
    )

    logout(request)
