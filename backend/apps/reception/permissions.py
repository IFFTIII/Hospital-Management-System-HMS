from rest_framework.permissions import BasePermission

class IsAuthenticatedReceptionStaff(BasePermission):
    message = "You do not have permission to use reception operations."
    def has_permission(self, request, view):
        user = request.user
        return bool(user and user.is_authenticated and (user.is_staff or user.is_superuser))
