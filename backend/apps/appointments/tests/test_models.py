from datetime import date, time
from django.contrib.auth import get_user_model
from django.test import TestCase
from apps.patients.models import Patient
from apps.appointments.models import Appointment

class AppointmentModelTests(TestCase):
    def test_appointment_links_patient_and_doctor(self):
        user = get_user_model().objects.create_user(email="doctor@example.com", password="Test-pass-123")
        creator = get_user_model().objects.create_user(email="reception@example.com", password="Test-pass-123")
        patient = Patient.objects.create(
            first_name="Test", last_name="Patient", date_of_birth=date(1990, 1, 1),
            gender="male", phone="03000000000", address="Test address",
        )
        appointment = Appointment.objects.create(
            patient=patient, doctor=user, department_name="General Medicine",
            appointment_date=date(2027, 1, 5), appointment_time=time(9, 0),
            created_by=creator,
        )
        self.assertEqual(appointment.patient_id, patient.pk)
        self.assertEqual(appointment.payment_status, "pending")
