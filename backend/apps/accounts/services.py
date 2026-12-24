from django.contrib.auth import authenticate, get_user_model, login, logout
from django.db import transaction


class InvalidCurrentPasswordError(Exception):
    """Raised when the supplied current password is incorrect."""


def authenticate_user(*, request, email, password):
    """
    Authenticate a user using their email address and password.

    Returns the authenticated user or None.

    Django's authentication backend handles inactive accounts.
    """

    user = authenticate(
        request=request,
        email=email,
        password=password,
    )

    if user is None or not user.is_active:
        return None

    login(request, user)

    return user


def logout_user(*, request):
    """Invalidate the current user's session."""

    logout(request)


@transaction.atomic
def change_user_password(
    *,
    request,
    user,
    current_password,
    new_password,
):
    """
    Change a user's password and invalidate existing sessions.

    The user record is locked while the current password is checked
    and the new password is saved, preventing concurrent password
    changes from using the same outdated password.

    Django's session authentication hash invalidates other sessions
    when they are next accessed.

    The current session is explicitly logged out.

    The caller is responsible for validating the new password
    against the configured Django password policy.
    """

    User = get_user_model()

    locked_user = User.objects.select_for_update().get(
        pk=user.pk,
    )

    if not locked_user.check_password(current_password):
        raise InvalidCurrentPasswordError(
            "The current password is incorrect.",
        )

    locked_user.set_password(new_password)

    locked_user.save(
        update_fields=["password"],
    )

    logout(request)
