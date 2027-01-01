from .models import DoctorProfile


def get_doctor_profile(user):
    return (
        DoctorProfile.objects
        .select_related("user")
        .filter(
            user=user,
            is_active=True,
            user__is_active=True,
        )
        .first()
    )


def get_doctor_profile_by_id(doctor_id):
    return (
        DoctorProfile.objects
        .select_related("user")
        .filter(id=doctor_id)
        .first()
    )


def get_active_doctors():
    return (
        DoctorProfile.objects
        .select_related("user")
        .filter(
            is_active=True,
            user__is_active=True,
        )
    )