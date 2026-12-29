import pytest
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Permission
from rest_framework.test import APIClient

from apps.organization.models import Department, DepartmentMembership

User = get_user_model()

BASE_URL = "/api/v1/organization"
CSRF_URL = "/api/v1/auth/csrf/"
TEST_PASSWORD = "StrongPassword123!"


def create_user(email):
    return User.objects.create_user(
        email=email,
        password=TEST_PASSWORD,
    )


def grant_permission(user, codename):
    permission = Permission.objects.get(
        content_type__app_label="organization",
        codename=codename,
    )
    user.user_permissions.add(permission)


def authenticated_client(user):
    client = APIClient()
    client.force_authenticate(user=user)
    return client


def session_authenticated_client(user):
    client = APIClient(enforce_csrf_checks=True)
    assert client.login(email=user.email, password=TEST_PASSWORD)
    return client


@pytest.mark.django_db
def test_anonymous_user_cannot_list_departments():
    client = APIClient()

    response = client.get(f"{BASE_URL}/departments/")

    assert response.status_code == 401


@pytest.mark.django_db
def test_authenticated_user_without_permission_cannot_list_departments():
    user = create_user("staff@example.com")
    client = authenticated_client(user)

    response = client.get(f"{BASE_URL}/departments/")

    assert response.status_code == 403


@pytest.mark.django_db
def test_user_with_department_permission_can_list_departments():
    user = create_user("admin@example.com")
    grant_permission(user, "view_department")

    Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    client = authenticated_client(user)
    response = client.get(f"{BASE_URL}/departments/")

    assert response.status_code == 200
    assert len(response.data) == 1
    assert response.data[0]["name"] == "Cardiology"


@pytest.mark.django_db
def test_user_with_add_permission_can_create_department():
    user = create_user("admin@example.com")
    grant_permission(user, "add_department")

    client = authenticated_client(user)
    response = client.post(
        f"{BASE_URL}/departments/",
        {
            "name": "Cardiology",
            "code": "CARDIOLOGY",
            "description": "Heart care department",
        },
        format="json",
    )

    assert response.status_code == 201
    assert response.data["name"] == "Cardiology"
    assert response.data["code"] == "cardiology"
    assert Department.objects.filter(code="cardiology").exists()


@pytest.mark.django_db
def test_duplicate_department_returns_conflict():
    user = create_user("admin@example.com")
    grant_permission(user, "add_department")

    Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    client = authenticated_client(user)
    response = client.post(
        f"{BASE_URL}/departments/",
        {
            "name": "Cardiology",
            "code": "cardiology-new",
        },
        format="json",
    )

    assert response.status_code == 409


@pytest.mark.django_db
def test_user_with_change_permission_can_update_department():
    user = create_user("admin@example.com")
    grant_permission(user, "change_department")

    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    client = authenticated_client(user)
    response = client.patch(
        f"{BASE_URL}/departments/{department.pk}/",
        {"name": "Heart Care"},
        format="json",
    )

    department.refresh_from_db()

    assert response.status_code == 200
    assert response.data["name"] == "Heart Care"
    assert department.name == "Heart Care"


@pytest.mark.django_db
def test_user_with_deactivate_permission_can_deactivate_department():
    user = create_user("admin@example.com")
    grant_permission(user, "deactivate_department")

    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    client = authenticated_client(user)
    response = client.delete(
        f"{BASE_URL}/departments/{department.pk}/",
    )

    department.refresh_from_db()

    assert response.status_code == 204
    assert department.is_active is False


@pytest.mark.django_db
def test_user_can_view_own_department_memberships():
    user = create_user("staff@example.com")
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )
    DepartmentMembership.objects.create(
        user=user,
        department=department,
    )

    client = authenticated_client(user)
    response = client.get(f"{BASE_URL}/memberships/")

    assert response.status_code == 200
    assert len(response.data) == 1
    assert response.data[0]["department_name"] == "Cardiology"


@pytest.mark.django_db
def test_user_without_permission_cannot_view_department_members():
    user = create_user("staff@example.com")
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    client = authenticated_client(user)
    response = client.get(
        f"{BASE_URL}/memberships/?department={department.pk}",
    )

    assert response.status_code == 403


@pytest.mark.django_db
def test_user_with_view_membership_permission_can_view_department_members():
    user = create_user("admin@example.com")
    grant_permission(user, "view_departmentmembership")

    member = create_user("member@example.com")
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )
    DepartmentMembership.objects.create(
        user=member,
        department=department,
    )

    client = authenticated_client(user)
    response = client.get(
        f"{BASE_URL}/memberships/?department={department.pk}",
    )

    assert response.status_code == 200
    assert len(response.data) == 1
    assert response.data[0]["user_email"] == "member@example.com"


@pytest.mark.django_db
def test_user_with_manage_permission_can_assign_department():
    admin = create_user("admin@example.com")
    grant_permission(admin, "manage_department_memberships")

    member = create_user("member@example.com")
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    client = authenticated_client(admin)
    response = client.post(
        f"{BASE_URL}/memberships/",
        {
            "user_id": member.pk,
            "department_id": department.pk,
            "is_primary": True,
        },
        format="json",
    )

    assert response.status_code == 201
    assert response.data["user_email"] == "member@example.com"
    assert response.data["department_name"] == "Cardiology"

    membership = DepartmentMembership.objects.get(
        user=member,
        department=department,
    )
    assert membership.is_primary is True


@pytest.mark.django_db
def test_user_without_manage_permission_cannot_assign_department():
    admin = create_user("admin@example.com")
    member = create_user("member@example.com")
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    client = authenticated_client(admin)
    response = client.post(
        f"{BASE_URL}/memberships/",
        {
            "user_id": member.pk,
            "department_id": department.pk,
        },
        format="json",
    )

    assert response.status_code == 403
    assert not DepartmentMembership.objects.filter(
        user=member,
        department=department,
    ).exists()


@pytest.mark.django_db
def test_user_with_manage_permission_can_deactivate_membership():
    admin = create_user("admin@example.com")
    grant_permission(admin, "manage_department_memberships")

    member = create_user("member@example.com")
    department = Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )
    membership = DepartmentMembership.objects.create(
        user=member,
        department=department,
        is_primary=True,
    )

    client = authenticated_client(admin)
    response = client.post(
        f"{BASE_URL}/memberships/{membership.pk}/deactivate/",
    )

    membership.refresh_from_db()

    assert response.status_code == 204
    assert membership.is_active is False
    assert membership.is_primary is False


@pytest.mark.django_db
@pytest.mark.parametrize(
    ("department_id", "expected_status"),
    [
        ("invalid", 400),
        ("0", 400),
        ("999999", 404),
    ],
)
def test_department_members_query_validates_department_id(
    department_id,
    expected_status,
):
    user = create_user("admin@example.com")
    grant_permission(user, "view_departmentmembership")

    client = authenticated_client(user)
    response = client.get(
        f"{BASE_URL}/memberships/?department={department_id}",
    )

    assert response.status_code == expected_status


@pytest.mark.django_db
def test_session_authenticated_user_can_list_departments():
    user = create_user("session-admin@example.com")
    grant_permission(user, "view_department")

    Department.objects.create(
        name="Cardiology",
        code="cardiology",
    )

    client = session_authenticated_client(user)
    response = client.get(f"{BASE_URL}/departments/")

    assert response.status_code == 200
    assert len(response.data) == 1
    assert response.data[0]["name"] == "Cardiology"


@pytest.mark.django_db
def test_session_authenticated_post_without_csrf_token_is_rejected():
    user = create_user("session-admin@example.com")
    grant_permission(user, "add_department")

    client = session_authenticated_client(user)
    response = client.post(
        f"{BASE_URL}/departments/",
        {
            "name": "Cardiology",
            "code": "cardiology",
        },
        format="json",
    )

    assert response.status_code == 403
    assert not Department.objects.filter(code="cardiology").exists()


@pytest.mark.django_db
def test_session_authenticated_post_with_csrf_token_succeeds():
    user = create_user("session-admin@example.com")
    grant_permission(user, "add_department")

    client = session_authenticated_client(user)

    csrf_response = client.get(CSRF_URL)

    assert csrf_response.status_code == 200
    csrf_token = csrf_response.data["csrfToken"]

    response = client.post(
        f"{BASE_URL}/departments/",
        {
            "name": "Cardiology",
            "code": "cardiology",
        },
        format="json",
        HTTP_X_CSRFTOKEN=csrf_token,
    )

    assert response.status_code == 201
    assert Department.objects.filter(code="cardiology").exists()
