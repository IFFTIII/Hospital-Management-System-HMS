from django.test import SimpleTestCase
from apps.reception.serializers import CheckInSearchSerializer, QueueEntrySerializer, ConsultationTokenSerializer

class ReceptionSerializerTests(SimpleTestCase):
    def test_serializers_are_defined(self):
        self.assertTrue(CheckInSearchSerializer and QueueEntrySerializer and ConsultationTokenSerializer)
