from django.test import SimpleTestCase

from apps.doctors.services import create_doctor_profile


class DoctorServiceTests(SimpleTestCase):
    def test_create_doctor_profile_requires_user(self):
        with self.assertRaises(Exception):
            create_doctor_profile(
                user=None,
                doctor_code="DOC-001",
            )