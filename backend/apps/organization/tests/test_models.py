import pytest
from django.contrib.auth import get_user_model
from django.db import IntegrityError, transaction

from apps.organization.models import Department, DepartmentMembership

User = get_user_model()


@pytest.mark.django_db
def test_department_normalizes_code_and_name():
    department = Department.objects.create(
        name="  Cardiology  ",
        code="CARDIOLOGY",
    )

    assert department.name == "Cardiology"
    assert department.code == "cardiology"


@pytest.mark.django_db
@pytest.mark.parametrize(
    ("first_name", "first_code", "second_name", "second_code"),
    [
        ("Cardiology", "cardiology", "cardiology", "cardiology-unit"),
        ("Cardiology", "cardiology", "Emergency", "CARDIOLOGY"),
    ],
)
def test_department_name_and_code_are_case_insensitively_unique(
    first_name,
    first_code,
    second_name,
    second_code,
):
    Department.objects.create(
        name=first_name,
        code=first_code,
    )

    with pytest.raises(IntegrityError), transaction.atomic():
        Department.objects.create(
            name=second_name,
            code=second_code,
        )


@pytest.mark.django_db
def test_user_can_have_multiple_departments():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )

    first = Department.objects.create(name="Cardiology", code="cardiology")
    second = Department.objects.create(name="Emergency", code="emergency")

    DepartmentMembership.objects.create(user=user, department=first)
    DepartmentMembership.objects.create(user=user, department=second)

    assert user.department_memberships.count() == 2


@pytest.mark.django_db
def test_user_cannot_have_multiple_primary_departments():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )

    first = Department.objects.create(name="Cardiology", code="cardiology")
    second = Department.objects.create(name="Emergency", code="emergency")

    DepartmentMembership.objects.create(
        user=user,
        department=first,
        is_primary=True,
    )

    with pytest.raises(IntegrityError), transaction.atomic():
        DepartmentMembership.objects.create(
            user=user,
            department=second,
            is_primary=True,
        )


@pytest.mark.django_db
def test_inactive_membership_cannot_be_primary():
    user = User.objects.create_user(
        email="staff@example.com",
        password="StrongPassword123!",
    )
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    with pytest.raises(IntegrityError), transaction.atomic():
        DepartmentMembership.objects.create(
            user=user,
            department=department,
            is_primary=True,
            is_active=False,
        )
