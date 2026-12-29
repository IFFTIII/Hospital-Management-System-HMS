from rest_framework.permissions import BasePermission


class OrganizationPermission(BasePermission):
    """Base permission for authenticated organization users."""

    permission_codename = None

    def has_permission(self, request, view):
        return bool(
            request.user
            and request.user.is_authenticated
            and self.permission_codename
            and request.user.has_perm(f"organization.{self.permission_codename}")
        )


class CanViewDepartments(OrganizationPermission):
    permission_codename = "view_department"


class CanAddDepartments(OrganizationPermission):
    permission_codename = "add_department"


class CanChangeDepartments(OrganizationPermission):
    permission_codename = "change_department"


class CanDeactivateDepartments(OrganizationPermission):
    permission_codename = "deactivate_department"


class CanManageDepartments(BasePermission):
    """
    Permission for department-management endpoints.

    The required permission depends on the HTTP method.
    """

    method_permissions = {
        "POST": "organization.add_department",
        "PATCH": "organization.change_department",
        "PUT": "organization.change_department",
        "DELETE": "organization.deactivate_department",
    }

    def has_permission(self, request, view):
        permission = self.method_permissions.get(request.method)

        return bool(
            permission
            and request.user
            and request.user.is_authenticated
            and request.user.has_perm(permission)
        )


class CanViewDepartmentMemberships(BasePermission):
    """
    Allows users to view their own memberships.

    Department-wide membership listings require the dedicated view
    permission or the department-membership management permission.
    """

    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False

        department_id = request.query_params.get("department")

        if not department_id:
            return True

        return request.user.has_perm(
            "organization.view_departmentmembership"
        ) or request.user.has_perm("organization.manage_department_memberships")


class CanManageDepartmentMemberships(OrganizationPermission):
    permission_codename = "manage_department_memberships"
