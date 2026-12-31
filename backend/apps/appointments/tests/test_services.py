from datetime import date, time
from django.contrib.auth import get_user_model
from django.test import TestCase
from apps.patients.models import Patient
from apps.appointments.models import Appointment
from apps.appointments.services import change_appointment_status

class AppointmentServiceTests(TestCase):
    def setUp(self):
        User = get_user_model()
        self.doctor = User.objects.create_user(email="doctor2@example.com", password="Test-pass-123")
        self.creator = User.objects.create_user(email="reception2@example.com", password="Test-pass-123")
        patient = Patient.objects.create(
            first_name="Service", last_name="Patient", date_of_birth=date(1985, 2, 2),
            gender="female", phone="03000000001", address="Test address",
        )
        self.appointment = Appointment.objects.create(
            patient=patient, doctor=self.doctor, department_name="Medicine",
            appointment_date=date(2027, 1, 6), appointment_time=time(10, 0),
            created_by=self.creator,
        )

    def test_status_can_be_updated(self):
        updated = change_appointment_status(appointment_id=self.appointment.pk, status="checked_in")
        self.assertEqual(updated.status, "checked_in")
