from django.db.models import Q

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


def get_all_doctors():
    return DoctorProfile.objects.select_related("user").all()


def search_doctors(queryset, search=""):
    search = search.strip()

    if not search:
        return queryset

    return queryset.filter(
        Q(doctor_code__icontains=search)
        | Q(user__email__icontains=search)
        | Q(user__first_name__icontains=search)
        | Q(user__last_name__icontains=search)
        | Q(specialty__icontains=search)
        | Q(department_name__icontains=search)
        | Q(license_number__icontains=search)
    ).distinct()