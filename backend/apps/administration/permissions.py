from rest_framework.permissions import BasePermission


class AdministrationPermission(BasePermission):
    permission_codename = None
    permission_app = None

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        if not self.permission_codename or not self.permission_app:
            return False

        return user.has_perm(
            f"{self.permission_app}.{self.permission_codename}"
        )


class CanViewUsers(AdministrationPermission):
    permission_app = "accounts"
    permission_codename = "view_user"


class CanAddUsers(AdministrationPermission):
    permission_app = "accounts"
    permission_codename = "add_user"


class CanChangeUsers(AdministrationPermission):
    permission_app = "accounts"
    permission_codename = "change_user"


class CanViewRoles(AdministrationPermission):
    permission_app = "auth"
    permission_codename = "view_group"


class CanAddRoles(AdministrationPermission):
    permission_app = "auth"
    permission_codename = "add_group"


class CanChangeRoles(AdministrationPermission):
    permission_app = "auth"
    permission_codename = "change_group"


class CanManageUserPermissions(AdministrationPermission):
    permission_app = "auth"
    permission_codename = "change_permission"