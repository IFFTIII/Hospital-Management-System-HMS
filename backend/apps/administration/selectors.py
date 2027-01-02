from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group, Permission
from django.db.models import Q

User = get_user_model()


def get_users(*, search=None, is_active=None):
    queryset = User.objects.prefetch_related("groups").order_by(
        "first_name",
        "last_name",
        "email",
    )

    if search:
        queryset = queryset.filter(
            Q(first_name__icontains=search)
            | Q(last_name__icontains=search)
            | Q(email__icontains=search)
        )

    if is_active is not None:
        queryset = queryset.filter(is_active=is_active)

    return queryset


def get_user(*, user_id):
    return (
        User.objects.prefetch_related("groups")
        .filter(pk=user_id)
        .first()
    )


def get_roles(*, search=None):
    queryset = Group.objects.prefetch_related(
        "permissions__content_type"
    ).order_by("name")

    if search:
        queryset = queryset.filter(name__icontains=search)

    return queryset


def get_role(*, role_id):
    return (
        Group.objects.prefetch_related(
            "permissions__content_type"
        )
        .filter(pk=role_id)
        .first()
    )


def get_available_permissions(*, search=None, app_label=None):
    queryset = Permission.objects.select_related(
        "content_type"
    ).order_by(
        "content_type__app_label",
        "codename",
    )

    if search:
        queryset = queryset.filter(
            Q(name__icontains=search)
            | Q(codename__icontains=search)
        )

    if app_label:
        queryset = queryset.filter(
            content_type__app_label=app_label
        )

    return queryset