import logging
import secrets

from django.conf import settings
from django.contrib.auth import (
    authenticate,
    get_user_model,
    login,
    logout,
)
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth.tokens import default_token_generator
from django.core.exceptions import ValidationError as DjangoValidationError
from django.core.mail import send_mail
from django.db import IntegrityError, connection, transaction
from django.utils.encoding import force_bytes, force_str
from django.utils.http import urlsafe_base64_decode, urlsafe_base64_encode

logger = logging.getLogger(__name__)


class InvalidCurrentPasswordError(Exception):
    """Raised when the supplied current password is incorrect."""


class InitialSetupAlreadyCompletedError(Exception):
    """Raised when initial administrator setup has already been completed."""


class InvalidBootstrapSecretError(Exception):
    """Raised when the installation bootstrap secret is invalid or unavailable."""


class SignupEmailAlreadyExistsError(Exception):
    """Raised when a patient account email address is already registered."""


class InvalidPasswordResetTokenError(Exception):
    """Raised when a password-reset UID or token is invalid or expired."""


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


def request_password_reset(*, email):
    """
    Send a password-reset email when an active account exists.

    The caller must return the same generic API response regardless
    of whether an account exists.

    Reset tokens are delivered only through email and are never
    returned from this service.

    Email delivery failures are logged without exposing account
    existence or SMTP details through the API response.
    """

    User = get_user_model()
    normalized_email = email.strip().lower()

    user = User.objects.filter(
        email__iexact=normalized_email,
        is_active=True,
    ).first()

    if user is None:
        return

    uid = urlsafe_base64_encode(
        force_bytes(user.pk),
    )

    token = default_token_generator.make_token(user)

    reset_url = (
        f"{settings.HMS_FRONTEND_URL.rstrip('/')}/auth/reset-password?uid={uid}&token={token}"
    )

    message = (
        "We received a request to reset your Hospital Management "
        "System account password.\n\n"
        "Use the link below to choose a new password:\n\n"
        f"{reset_url}\n\n"
        "If you did not request a password reset, you can ignore "
        "this email.\n\n"
        "For security, this link expires automatically."
    )

    try:
        sent_count = send_mail(
            subject="Reset your HMS account password",
            message=message,
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[user.email],
            fail_silently=False,
        )

        if sent_count != 1:
            logger.warning(
                "Password-reset email was not sent successfully. Django reported %s messages sent.",
                sent_count,
            )

    except Exception:
        logger.exception(
            "Password-reset email delivery failed for user ID %s.",
            user.pk,
        )


def _get_password_reset_user(*, uid, token):
    """
    Decode the submitted UID and verify its password-reset token.

    Invalid, expired, reused and unknown-user tokens produce the
    same service exception.
    """

    User = get_user_model()

    try:
        user_id = force_str(
            urlsafe_base64_decode(uid),
        )

        user = User.objects.get(
            pk=user_id,
            is_active=True,
        )
    except (
        TypeError,
        ValueError,
        OverflowError,
        DjangoValidationError,
        User.DoesNotExist,
    ) as exc:
        raise InvalidPasswordResetTokenError(
            "The password-reset link is invalid or has expired.",
        ) from exc

    if not default_token_generator.check_token(user, token):
        raise InvalidPasswordResetTokenError(
            "The password-reset link is invalid or has expired.",
        )

    return user


def get_password_reset_user(*, uid, token):
    """
    Return the verified user for reset-serializer password validation.

    The caller must still invoke reset_user_password(), which verifies
    the token again while holding a database row lock.
    """

    return _get_password_reset_user(
        uid=uid,
        token=token,
    )


@transaction.atomic
def reset_user_password(
    *,
    uid,
    token,
    new_password,
):
    """
    Reset a user's password using a valid, single-use token.

    The user row is locked and the token is checked again inside
    the transaction. Changing the password invalidates the token
    and existing authenticated sessions.
    """

    User = get_user_model()

    try:
        user_id = force_str(
            urlsafe_base64_decode(uid),
        )

        locked_user = User.objects.select_for_update().get(
            pk=user_id,
            is_active=True,
        )
    except (
        TypeError,
        ValueError,
        OverflowError,
        DjangoValidationError,
        User.DoesNotExist,
    ) as exc:
        raise InvalidPasswordResetTokenError(
            "The password-reset link is invalid or has expired.",
        ) from exc

    if not default_token_generator.check_token(
        locked_user,
        token,
    ):
        raise InvalidPasswordResetTokenError(
            "The password-reset link is invalid or has expired.",
        )

    validate_password(
        new_password,
        user=locked_user,
    )

    locked_user.set_password(new_password)
    locked_user.save(
        update_fields=["password"],
    )

    return locked_user
