from django.test import SimpleTestCase

from apps.doctors.views import (
    DoctorDashboardView,
    DoctorMyProfileView,
    DoctorProfileUpdateView,
)


class DoctorViewTests(SimpleTestCase):
    def test_dashboard_view_exists(self):
        self.assertTrue(callable(DoctorDashboardView.as_view()))

    def test_profile_view_exists(self):
        self.assertTrue(callable(DoctorMyProfileView.as_view()))

    def test_profile_update_view_exists(self):
        self.assertTrue(callable(DoctorProfileUpdateView.as_view()))