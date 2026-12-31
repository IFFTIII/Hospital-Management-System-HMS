from django.test import TestCase
from django.utils import timezone

from apps.patients.models import Patient
from apps.patients.services import DuplicatePatientError, register_patient


class PatientServiceTests(TestCase):
    def payload(self):
        return {
            "first_name": "Amina",
            "last_name": "Khan",
            "date_of_birth": timezone.localdate().replace(year=timezone.localdate().year - 25),
            "gender": Patient.Gender.FEMALE,
            "phone": "03001234567",
            "address": "Skardu",
            "blood_group": Patient.BloodGroup.UNKNOWN,
        }

    def test_register_patient_assigns_mrn(self):
        patient = register_patient(validated_data=self.payload())
        self.assertRegex(patient.mrn, r"^HMS-\d{4}-\d{6}$")

    def test_possible_duplicate_is_rejected(self):
        register_patient(validated_data=self.payload())
        with self.assertRaises(DuplicatePatientError):
            register_patient(validated_data=self.payload())
