
from datetime import date, timedelta

from django.contrib.auth import get_user_model
from rest_framework import status
from rest_framework.test import APITestCase


class PatientRegistrationAPITests(APITestCase):
    def setUp(self):
        user_model = get_user_model()

        self.user = user_model.objects.create_user(
            email="patient-test@example.com",
            password="Test-password-123",
        )

        self.client.force_authenticate(user=self.user)
        self.url = "/api/v1/patients/"

    def payload(self, phone="03001234567"):
        return {
            "first_name": "Amina",
            "last_name": "Khan",
            "date_of_birth": (
                date.today() - timedelta(days=25 * 365)
            ).isoformat(),
            "gender": "female",
            "marital_status": "single",
            "phone": phone,
            "email": "amina@example.com",
            "address": "Skardu",
            "blood_group": "unknown",
            "allergies": "",
            "medical_notes": "",
            "emergency_contact_name": "Sara Khan",
            "emergency_contact_relationship": "Sister",
            "emergency_contact_phone": "03009876543",
        }

    def test_authenticated_user_can_register_patient(self):
        response = self.client.post(
            self.url,
            self.payload(),
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_201_CREATED,
        )
        self.assertTrue(response.data["mrn"].startswith("HMS-"))
        self.assertEqual(
            response.data["patient"]["phone"],
            "03001234567",
        )

    def test_possible_duplicate_returns_conflict(self):
        self.client.post(
            self.url,
            self.payload(),
            format="json",
        )

        response = self.client.post(
            self.url,
            self.payload(),
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_409_CONFLICT,
        )
        self.assertEqual(
            response.data["code"],
            "possible_duplicate_patient",
        )

    def test_unauthenticated_request_is_rejected(self):
        self.client.force_authenticate(user=None)

        response = self.client.post(
            self.url,
            self.payload(),
            format="json",
        )

        self.assertEqual(
            response.status_code,
            status.HTTP_403_FORBIDDEN,
        )
