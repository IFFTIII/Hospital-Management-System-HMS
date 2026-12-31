from django.test import SimpleTestCase
from apps.appointments.views import AppointmentListCreateView, AppointmentDetailView

class AppointmentViewTests(SimpleTestCase):
    def test_views_are_defined(self):
        self.assertTrue(AppointmentListCreateView)
        self.assertTrue(AppointmentDetailView)
