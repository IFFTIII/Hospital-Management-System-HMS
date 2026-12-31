from django.test import SimpleTestCase
from apps.appointments.serializers import AppointmentSerializer

class AppointmentSerializerTests(SimpleTestCase):
    def test_serializer_class_is_available(self):
        self.assertTrue(AppointmentSerializer)
