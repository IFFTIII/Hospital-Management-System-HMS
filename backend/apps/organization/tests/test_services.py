from concurrent.futures import ThreadPoolExecutor
from threading import Barrier

import pytest
from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.db import close_old_connections, connection, connections

from apps.organization.models import Department, DepartmentMembership
from apps.organization.services import (
    DepartmentAlreadyExistsError,
    DepartmentMembershipAlreadyExistsError,
    InvalidDepartmentMembershipError,
    assign_department,
    create_department,
    deactivate_department,
    remove_department_membership,
    set_primary_department,
    update_department,
)

User = get_user_model()


def run_concurrently(*operations):
    """Run operations simultaneously using independent database connections."""
    barrier = Barrier(len(operations) + 1)

    def execute(operation):
        close_old_connections()

        try:
            database_connection = connections["default"]
            database_connection.ensure_connection()

            with database_connection.cursor() as cursor:
                cursor.execute("SET lock_timeout = '5s'")

            barrier.wait(timeout=10)

            return operation()
        finally:
            connections.close_all()

    with ThreadPoolExecutor(max_workers=len(operations)) as executor:
        futures = [executor.submit(execute, operation) for operation in operations]

        barrier.wait(timeout=10)

        return [future.result(timeout=15) for future in futures]


@pytest.mark.django_db
def test_create_department():
    department = create_department(
        name=" Cardiology ",
        code="CARDIOLOGY",
    )

    assert department.name == "Cardiology"
    assert department.code == "cardiology"


@pytest.mark.django_db
@pytest.mark.parametrize(
    ("name", "code"),
    [
        ("", "cardiology"),
        ("Cardiology", ""),
        ("   ", "cardiology"),
        ("Cardiology", "   "),
    ],
)
def test_create_department_rejects_blank_name_or_code(name, code):
    with pytest.raises(ValidationError):
        create_department(name=name, code=code)


@pytest.mark.django_db
@pytest.mark.parametrize(
    ("name", "code"),
    [
        ("Cardiology", "emergency"),
        ("Emergency", "cardiology"),
    ],
)
def test_create_department_rejects_duplicate_name_or_code(name, code):
    Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    with pytest.raises(DepartmentAlreadyExistsError):
        create_department(name=name, code=code)


@pytest.mark.django_db
def test_update_department_normalizes_name_and_code():
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    updated = update_department(
        department=department,
        name=" Emergency ",
        code="EMERGENCY",
    )

    assert updated.name == "Emergency"
    assert updated.code == "emergency"


@pytest.mark.django_db
def test_update_department_rejects_duplicate_name_or_code():
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )
    Department.objects.create(
        name="Emergency",
        code="emergency",
    )

    with pytest.raises(DepartmentAlreadyExistsError):
        update_department(
            department=department,
            name="Emergency",
        )


@pytest.mark.django_db
def test_update_department_rejects_unsupported_fields():
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    with pytest.raises(ValidationError):
        update_department(
            department=department,
            unsupported_field="value",
        )


@pytest.mark.django_db
def test_update_department_cannot_bypass_deactivation_service():
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    with pytest.raises(ValidationError):
        update_department(
            department=department,
            is_active=False,
        )

    department.refresh_from_db()

    assert department.is_active is True


@pytest.mark.django_db
def test_assign_multiple_departments_to_user():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )

    first = Department.objects.create(name="Cardiology", code="cardiology")
    second = Department.objects.create(name="Emergency", code="emergency")

    assign_department(user=user, department=first)
    assign_department(user=user, department=second)

    assert user.department_memberships.count() == 2


@pytest.mark.django_db
def test_assign_department_rejects_inactive_department():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
        is_active=False,
    )

    with pytest.raises(InvalidDepartmentMembershipError):
        assign_department(user=user, department=department)


@pytest.mark.django_db
def test_assign_department_rejects_inactive_user():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )
    user.is_active = False
    user.save(update_fields=["is_active"])

    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    with pytest.raises(InvalidDepartmentMembershipError):
        assign_department(user=user, department=department)


@pytest.mark.django_db
def test_primary_department_can_be_changed():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )

    first = Department.objects.create(name="Cardiology", code="cardiology")
    second = Department.objects.create(name="Emergency", code="emergency")

    first_membership = assign_department(
        user=user,
        department=first,
        is_primary=True,
    )
    second_membership = assign_department(
        user=user,
        department=second,
    )

    set_primary_department(membership=second_membership)

    first_membership.refresh_from_db()
    second_membership.refresh_from_db()

    assert first_membership.is_primary is False
    assert second_membership.is_primary is True


@pytest.mark.django_db
def test_set_primary_department_rejects_inactive_membership():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )
    membership = DepartmentMembership.objects.create(
        user=user,
        department=department,
        is_active=False,
    )

    with pytest.raises(InvalidDepartmentMembershipError):
        set_primary_department(membership=membership)


@pytest.mark.django_db
def test_set_primary_department_rejects_inactive_department():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )
    membership = assign_department(user=user, department=department)

    department.is_active = False
    department.save(update_fields=["is_active", "updated_at"])

    with pytest.raises(InvalidDepartmentMembershipError):
        set_primary_department(membership=membership)


@pytest.mark.django_db
def test_set_primary_department_rejects_inactive_user():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )
    membership = assign_department(user=user, department=department)

    user.is_active = False
    user.save(update_fields=["is_active"])

    with pytest.raises(InvalidDepartmentMembershipError):
        set_primary_department(membership=membership)


@pytest.mark.django_db
def test_duplicate_membership_is_rejected():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    assign_department(user=user, department=department)

    with pytest.raises(DepartmentMembershipAlreadyExistsError):
        assign_department(user=user, department=department)


@pytest.mark.django_db
def test_deactivation_removes_primary_status():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )
    membership = assign_department(
        user=user,
        department=department,
        is_primary=True,
    )

    deactivate_department(department=department)

    membership.refresh_from_db()
    department.refresh_from_db()

    assert membership.is_primary is False
    assert membership.is_active is True
    assert department.is_active is False


@pytest.mark.django_db
def test_remove_department_membership_deactivates_membership():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )
    membership = assign_department(
        user=user,
        department=department,
        is_primary=True,
    )

    removed = remove_department_membership(membership=membership)

    removed.refresh_from_db()

    assert removed.is_active is False
    assert removed.is_primary is False


@pytest.mark.django_db(transaction=True)
def test_concurrent_assignment_and_department_deactivation():
    if connection.vendor != "postgresql":
        pytest.skip("This concurrency test requires PostgreSQL.")

    user = User.objects.create_user(
        email="concurrent-staff@example.com",
        password="StrongPassword123!",
    )
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    def assign():
        try:
            assign_department(
                user=user,
                department=department,
                is_primary=True,
            )
            return "assigned"
        except InvalidDepartmentMembershipError:
            return "rejected"

    def deactivate():
        deactivate_department(department=department)
        return "deactivated"

    assignment_result, deactivation_result = run_concurrently(
        assign,
        deactivate,
    )

    department.refresh_from_db()

    assert deactivation_result == "deactivated"
    assert department.is_active is False
    assert assignment_result in {"assigned", "rejected"}

    memberships = DepartmentMembership.objects.filter(
        user=user,
        department=department,
    )

    assert memberships.count() == (1 if assignment_result == "assigned" else 0)

    if assignment_result == "assigned":
        membership = memberships.get()
        assert membership.is_active is True
        assert membership.is_primary is False


@pytest.mark.django_db(transaction=True)
def test_concurrent_primary_department_changes_preserve_single_primary():
    if connection.vendor != "postgresql":
        pytest.skip("This concurrency test requires PostgreSQL.")

    user = User.objects.create_user(
        email="primary-concurrent@example.com",
        password="StrongPassword123!",
    )

    first = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )
    second = Department.objects.create(
        name="Emergency",
        code="emergency",
    )

    first_membership = assign_department(
        user=user,
        department=first,
        is_primary=True,
    )
    second_membership = assign_department(
        user=user,
        department=second,
    )

    results = run_concurrently(
        lambda: set_primary_department(membership=first_membership),
        lambda: set_primary_department(membership=second_membership),
    )

    assert len(results) == 2

    primary_memberships = DepartmentMembership.objects.filter(
        user=user,
        is_primary=True,
    )

    assert primary_memberships.count() == 1
    assert primary_memberships.get().department_id in {
        first.pk,
        second.pk,
    }
