from apps.doctors.models import DoctorProfile


def create_doctor_profile(user, **overrides):
    data = {
        "doctor_code": "DOC-TEST-001",
        "specialty": "General Medicine",
        "qualification": "MBBS",
        "department_name": "OPD",
        "phone": "03000000000",
    }

    data.update(overrides)

    return DoctorProfile.objects.create(
        user=user,
        **data,
    )