from django.test import TestCase

from apps.patients.models import Patient


class PatientModelTests(TestCase):
    def test_patient_string_representation(self):
        patient = Patient(
            mrn="HMS-2026-000001",
            first_name="Amina",
            last_name="Khan",
            date_of_birth="1995-05-10",
            gender=Patient.Gender.FEMALE,
            phone="03001234567",
            address="Skardu",
        )
        self.assertEqual(str(patient), "HMS-2026-000001 — Amina Khan")
