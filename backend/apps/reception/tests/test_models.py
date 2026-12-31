from django.test import SimpleTestCase
from apps.reception.models import PatientCheckIn, QueueEntry, ConsultationToken, TokenReprintLog

class ReceptionModelTests(SimpleTestCase):
    def test_models_are_defined(self):
        self.assertTrue(PatientCheckIn and QueueEntry and ConsultationToken and TokenReprintLog)
