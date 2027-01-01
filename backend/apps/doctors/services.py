from django.core.exceptions import ValidationError
from django.db import transaction

from .models import DoctorProfile


@transaction.atomic
def create_doctor_profile(
    *,
    user,
    doctor_code,
    specialty="",
    qualification="",
    license_number=None,
    department_name="",
    phone="",
    bio="",
):
    if not user or not user.is_active:
        raise ValidationError("An active user account is required.")

    if DoctorProfile.objects.filter(user=user).exists():
        raise ValidationError(
            "This user already has a doctor profile."
        )

    if DoctorProfile.objects.filter(
        doctor_code=doctor_code
    ).exists():
        raise ValidationError(
            "This doctor code is already in use."
        )

    profile = DoctorProfile.objects.create(
        user=user,
        doctor_code=doctor_code,
        specialty=specialty,
        qualification=qualification,
        license_number=license_number or None,
        department_name=department_name,
        phone=phone,
        bio=bio,
    )

    return profile


@transaction.atomic
def update_doctor_profile(profile, validated_data):
    for field, value in validated_data.items():
        setattr(profile, field, value)

    profile.full_clean()
    profile.save()

    return profile