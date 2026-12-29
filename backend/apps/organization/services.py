from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction

from .models import Department, DepartmentMembership

User = get_user_model()


class DepartmentAlreadyExistsError(Exception):
    """Raised when a department name or code already exists."""


class DepartmentMembershipAlreadyExistsError(Exception):
    """Raised when a user is already assigned to a department."""


class InvalidDepartmentMembershipError(Exception):
    """Raised when a department assignment is invalid."""


@transaction.atomic
def create_department(*, name, code, description=""):
    name = name.strip()
    code = code.strip().lower()

    if not name or not code:
        raise ValidationError("Department name and code are required.")

    try:
        with transaction.atomic():
            return Department.objects.create(
                name=name,
                code=code,
                description=description,
            )
    except IntegrityError as exc:
        raise DepartmentAlreadyExistsError from exc


@transaction.atomic
def update_department(*, department, **changes):
    allowed_fields = {"name", "code", "description"}

    if not set(changes).issubset(allowed_fields):
        raise ValidationError(
            "Unsupported department fields. Use the dedicated deactivation service "
            "to deactivate a department."
        )

    department = Department.objects.select_for_update().get(pk=department.pk)

    for field, value in changes.items():
        if field in {"name", "code"}:
            value = value.strip()

        if field == "code":
            value = value.lower()

        setattr(department, field, value)

    try:
        with transaction.atomic():
            department.save()
    except IntegrityError as exc:
        raise DepartmentAlreadyExistsError from exc

    return department


@transaction.atomic
def deactivate_department(*, department):
    # Lock affected users first, using the same order as membership operations.
    user_ids = list(
        DepartmentMembership.objects.filter(
            department_id=department.pk,
        )
        .order_by("user_id")
        .values_list("user_id", flat=True)
        .distinct()
    )

    list(User.objects.select_for_update().filter(pk__in=user_ids).order_by("pk"))

    # Lock the department after users to preserve the global lock order.
    department = Department.objects.select_for_update().get(pk=department.pk)

    # Lock memberships in a deterministic order before changing their state.
    memberships = list(
        DepartmentMembership.objects.select_for_update()
        .filter(department=department)
        .order_by("pk")
    )

    department.is_active = False
    department.save(update_fields=["is_active", "updated_at"])

    DepartmentMembership.objects.filter(
        pk__in=[membership.pk for membership in memberships],
        is_primary=True,
    ).update(is_primary=False)

    return department


@transaction.atomic
def assign_department(*, user, department, is_primary=False):
    user = User.objects.select_for_update().get(pk=user.pk)
    department = Department.objects.select_for_update().get(pk=department.pk)

    if not department.is_active:
        raise InvalidDepartmentMembershipError("Cannot assign a user to an inactive department.")

    if not user.is_active:
        raise InvalidDepartmentMembershipError("Cannot assign an inactive user to a department.")

    try:
        with transaction.atomic():
            membership = DepartmentMembership.objects.create(
                user=user,
                department=department,
                is_primary=False,
            )
    except IntegrityError as exc:
        raise DepartmentMembershipAlreadyExistsError from exc

    if is_primary:
        set_primary_department(membership=membership)

    return membership


@transaction.atomic
def set_primary_department(*, membership):
    user = User.objects.select_for_update().get(pk=membership.user_id)
    department = Department.objects.select_for_update().get(pk=membership.department_id)
    membership = DepartmentMembership.objects.select_for_update().get(pk=membership.pk)

    if not membership.is_active:
        raise InvalidDepartmentMembershipError("An inactive membership cannot be primary.")

    if not department.is_active:
        raise InvalidDepartmentMembershipError("An inactive department cannot be primary.")

    if not user.is_active:
        raise InvalidDepartmentMembershipError("An inactive user cannot have a primary department.")

    DepartmentMembership.objects.filter(
        user=user,
        is_primary=True,
    ).exclude(pk=membership.pk).update(is_primary=False)

    membership.is_primary = True
    membership.save(update_fields=["is_primary"])

    return membership


@transaction.atomic
def remove_department_membership(*, membership):
    User.objects.select_for_update().get(pk=membership.user_id)

    Department.objects.select_for_update().get(pk=membership.department_id)

    membership = DepartmentMembership.objects.select_for_update().get(pk=membership.pk)

    membership.is_active = False
    membership.is_primary = False
    membership.save(update_fields=["is_active", "is_primary"])

    return membership
