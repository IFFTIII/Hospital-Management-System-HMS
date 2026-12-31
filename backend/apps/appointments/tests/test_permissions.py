from django.test import SimpleTestCase
from apps.appointments.permissions import IsAuthenticatedAppointmentStaff

class AppointmentPermissionTests(SimpleTestCase):
    def test_permission_class_is_defined(self):
        self.assertTrue(IsAuthenticatedAppointmentStaff)
