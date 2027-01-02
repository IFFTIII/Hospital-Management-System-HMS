
from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group
from django.core.exceptions import ValidationError as DjangoValidationError
from django.db import transaction
from rest_framework.exceptions import ValidationError

from .constants import DOCTOR_GROUP_NAME
from .models import DoctorProfile


User = get_user_model()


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
        raise ValidationError({
            "user": "An active user account is required."
        })

    doctor_code = doctor_code.strip()

    license_number = (
        license_number.strip()
        if license_number and license_number.strip()
        else None
    )

    if DoctorProfile.objects.filter(user=user).exists():
        raise ValidationError({
            "user": "This user already has a doctor profile."
        })

    if DoctorProfile.objects.filter(
        doctor_code__iexact=doctor_code
    ).exists():
        raise ValidationError({
            "doctor_code": "This doctor code is already in use."
        })

    if license_number and DoctorProfile.objects.filter(
        license_number__iexact=license_number
    ).exists():
        raise ValidationError({
            "license_number": (
                "This medical license number is already registered. "
                "Please use the existing doctor profile or enter a valid number."
            )
        })

    profile = DoctorProfile.objects.create(
        user=user,
        doctor_code=doctor_code,
        specialty=specialty,
        qualification=qualification,
        license_number=license_number,
        department_name=department_name,
        phone=phone,
        bio=bio,
    )

    return profile


@transaction.atomic
def create_doctor_account(
    *,
    first_name,
    last_name,
    email,
    password,
    doctor_code,
    specialty="",
    qualification="",
    license_number=None,
    department_name="",
    phone="",
    bio="",
):
    email = email.strip().lower()
    doctor_code = doctor_code.strip()

    license_number = (
        license_number.strip()
        if license_number and license_number.strip()
        else None
    )

    if User.objects.filter(email__iexact=email).exists():
        raise ValidationError({
            "email": "This email is already registered."
        })

    if DoctorProfile.objects.filter(
        doctor_code__iexact=doctor_code
    ).exists():
        raise ValidationError({
            "doctor_code": "This doctor code is already registered."
        })

    if license_number and DoctorProfile.objects.filter(
        license_number__iexact=license_number
    ).exists():
        raise ValidationError({
            "license_number": (
                "This medical license number is already registered."
            )
        })

    user = User.objects.create_user(
        email=email,
        password=password,
        first_name=first_name,
        last_name=last_name,
        is_staff=False,
        is_superuser=False,
        is_active=True,
    )

    doctor_group, _ = Group.objects.get_or_create(
        name=DOCTOR_GROUP_NAME
    )

    user.groups.add(doctor_group)

    profile = create_doctor_profile(
        user=user,
        doctor_code=doctor_code,
        specialty=specialty,
        qualification=qualification,
        license_number=license_number,
        department_name=department_name,
        phone=phone,
        bio=bio,
    )

    return profile


@transaction.atomic
def update_doctor_profile(profile, validated_data):
    for field, value in validated_data.items():
        setattr(profile, field, value)

    try:
        profile.full_clean()
    except DjangoValidationError as exc:
        raise ValidationError(
            getattr(exc, "message_dict", {"detail": exc.messages})
        )

    profile.save()

    return profile


@transaction.atomic
def set_doctor_status(profile, is_active):
    profile.is_active = is_active
    profile.save(
        update_fields=["is_active", "updated_at"]
    )

    user = profile.user
    user.is_active = is_active
    user.save(update_fields=["is_active"])

    return profile
