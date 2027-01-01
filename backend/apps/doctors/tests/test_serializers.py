from django.test import SimpleTestCase

from apps.doctors.serializers import (
    DoctorProfileSerializer,
    DoctorProfileUpdateSerializer,
)


class DoctorSerializerTests(SimpleTestCase):
    def test_profile_update_serializer_fields(self):
        serializer = DoctorProfileUpdateSerializer()

        self.assertEqual(
            set(serializer.fields.keys()),
            {
                "specialty",
                "qualification",
                "license_number",
                "department_name",
                "phone",
                "bio",
            },
        )

    def test_profile_serializer_exposes_expected_fields(self):
        serializer = DoctorProfileSerializer()

        self.assertIn("doctor_code", serializer.fields)
        self.assertIn("user_email", serializer.fields)
        self.assertIn("specialty", serializer.fields)