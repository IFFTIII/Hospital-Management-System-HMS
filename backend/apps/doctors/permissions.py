from rest_framework.permissions import BasePermission

from .constants import DOCTOR_GROUP_NAME


class IsDoctor(BasePermission):
    message = "Doctor account access is required."

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        if user.is_superuser:
            return True

        return user.groups.filter(
            name=DOCTOR_GROUP_NAME
        ).exists()


class IsActiveDoctorProfile(BasePermission):
    message = "An active doctor profile is required."

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        if user.is_superuser:
            return True

        try:
            return (
                user.doctor_profile.is_active
                and user.doctor_profile.user.is_active
            )
        except Exception:
            return False