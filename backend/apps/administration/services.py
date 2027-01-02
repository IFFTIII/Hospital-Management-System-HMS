from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group, Permission
from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction

User = get_user_model()


# ============================================================
# CUSTOM EXCEPTIONS
# ============================================================

class AdministrationError(Exception):
    pass


class DuplicateUserError(AdministrationError):
    pass


class DuplicateRoleError(AdministrationError):
    pass


class InvalidAdministrationOperation(AdministrationError):
    pass


# ============================================================
# PERMISSION HELPERS
# ============================================================

def _permissions_for_groups(groups):
    """
    Collect all unique permissions assigned to the supplied
    Django Groups.
    """
    permission_ids = set()

    for group in groups:
        permission_ids.update(
            group.permissions.values_list("pk", flat=True)
        )

    return Permission.objects.filter(
        pk__in=permission_ids
    ).select_related("content_type")


def _ensure_actor_can_grant_permissions(*, actor, permissions):
    """
    Prevent an administrator from granting permissions
    they do not personally possess.
    """
    for permission in permissions:
        permission_name = (
            f"{permission.content_type.app_label}."
            f"{permission.codename}"
        )

        if not actor.has_perm(permission_name):
            raise InvalidAdministrationOperation(
                f"You cannot grant the permission: {permission_name}"
            )


# ============================================================
# USER MANAGEMENT
# ============================================================

@transaction.atomic
def create_user(
    *,
    actor,
    email,
    password,
    first_name="",
    last_name="",
    groups=None,
):
    email = email.strip().lower()
    groups = list(groups or [])

    if User.objects.filter(email__iexact=email).exists():
        raise DuplicateUserError(
            "This email address is already registered."
        )

    permissions = _permissions_for_groups(groups)

    _ensure_actor_can_grant_permissions(
        actor=actor,
        permissions=permissions,
    )

    try:
        with transaction.atomic():
            user = User.objects.create_user(
                email=email,
                password=password,
                first_name=first_name.strip(),
                last_name=last_name.strip(),
                is_active=True,
                is_staff=False,
                is_superuser=False,
            )
    except IntegrityError as exc:
        raise DuplicateUserError(
            "This email address is already registered."
        ) from exc

    if groups:
        user.groups.set(groups)

    return user


@transaction.atomic
def update_user(*, user, actor, changes):
    user = User.objects.select_for_update().get(
        pk=user.pk
    )

    allowed_fields = {
        "first_name",
        "last_name",
        "email",
        "groups",
    }

    if not set(changes).issubset(allowed_fields):
        raise ValidationError(
            "Unsupported user fields."
        )

    if user.is_superuser:
        raise InvalidAdministrationOperation(
            "Superuser accounts cannot be modified here."
        )

    if "email" in changes:
        email = changes["email"].strip().lower()

        if User.objects.filter(
            email__iexact=email
        ).exclude(pk=user.pk).exists():
            raise DuplicateUserError(
                "This email address is already registered."
            )

        user.email = email

    if "first_name" in changes:
        user.first_name = changes["first_name"].strip()

    if "last_name" in changes:
        user.last_name = changes["last_name"].strip()

    if "groups" in changes:
        groups = list(changes["groups"])

        permissions = _permissions_for_groups(groups)

        _ensure_actor_can_grant_permissions(
            actor=actor,
            permissions=permissions,
        )

        user.groups.set(groups)

    try:
        user.save()
    except IntegrityError as exc:
        raise DuplicateUserError(
            "This email address is already registered."
        ) from exc

    return user


@transaction.atomic
def deactivate_user(*, user):
    user = User.objects.select_for_update().get(
        pk=user.pk
    )

    if user.is_superuser:
        raise InvalidAdministrationOperation(
            "A superuser cannot be deactivated through this endpoint."
        )

    user.is_active = False

    user.save(
        update_fields=["is_active"]
    )

    return user


@transaction.atomic
def reactivate_user(*, user):
    user = User.objects.select_for_update().get(
        pk=user.pk
    )

    user.is_active = True

    user.save(
        update_fields=["is_active"]
    )

    return user


# ============================================================
# ROLE MANAGEMENT
# ============================================================

@transaction.atomic
def create_role(
    *,
    actor,
    name,
    permissions=None,
):
    name = name.strip()
    permissions = list(permissions or [])

    if not name:
        raise ValidationError(
            "Role name is required."
        )

    if Group.objects.filter(
        name__iexact=name
    ).exists():
        raise DuplicateRoleError(
            "This role already exists."
        )

    _ensure_actor_can_grant_permissions(
        actor=actor,
        permissions=permissions,
    )

    try:
        with transaction.atomic():
            role = Group.objects.create(
                name=name
            )
    except IntegrityError as exc:
        raise DuplicateRoleError(
            "This role already exists."
        ) from exc

    role.permissions.set(permissions)

    return role


@transaction.atomic
def update_role(
    *,
    actor,
    role,
    name=None,
    permissions=None,
):
    role = Group.objects.select_for_update().get(
        pk=role.pk
    )

    if name is not None:
        name = name.strip()

        if not name:
            raise ValidationError(
                "Role name is required."
            )

        if Group.objects.filter(
            name__iexact=name
        ).exclude(pk=role.pk).exists():
            raise DuplicateRoleError(
                "This role already exists."
            )

        role.name = name

        try:
            with transaction.atomic():
                role.save(update_fields=["name"])
        except IntegrityError as exc:
            raise DuplicateRoleError(
                "This role already exists."
            ) from exc

    if permissions is not None:
        permissions = list(permissions)

        _ensure_actor_can_grant_permissions(
            actor=actor,
            permissions=permissions,
        )

        role.permissions.set(permissions)

    return role


@transaction.atomic
def delete_role(*, role):
    role = Group.objects.select_for_update().get(
        pk=role.pk
    )

    if role.user_set.exists():
        raise InvalidAdministrationOperation(
            "This role is assigned to users and cannot be deleted."
        )

    role.delete()
