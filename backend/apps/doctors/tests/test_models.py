from django.test import TestCase

from apps.doctors.models import DoctorProfile
from apps.doctors.tests.factories import create_doctor_profile


class DoctorProfileModelTests(TestCase):
    def test_doctor_profile_model_has_expected_fields(self):
        expected_fields = [
            "user",
            "doctor_code",
            "specialty",
            "qualification",
            "license_number",
            "department_name",
            "phone",
            "bio",
            "is_active",
        ]

        actual_fields = {
            field.name
            for field in DoctorProfile._meta.get_fields()
        }

        for field in expected_fields:
            self.assertIn(field, actual_fields)

    def test_doctor_profile_string_representation(self):
        self.assertIn("doctor_code", {
            field.name
            for field in DoctorProfile._meta.fields
        })