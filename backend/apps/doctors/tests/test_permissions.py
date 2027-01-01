from types import SimpleNamespace
from unittest.mock import Mock

from django.test import SimpleTestCase
from rest_framework.test import APIRequestFactory

from apps.doctors.permissions import IsDoctor


class DoctorPermissionTests(SimpleTestCase):
    def setUp(self):
        self.factory = APIRequestFactory()
        self.permission = IsDoctor()

    def test_anonymous_user_is_denied(self):
        request = self.factory.get("/api/v1/doctors/dashboard/")

        request.user = SimpleNamespace(
            is_authenticated=False,
            is_superuser=False,
        )

        self.assertFalse(
            self.permission.has_permission(request, None)
        )

    def test_superuser_is_allowed(self):
        request = self.factory.get("/api/v1/doctors/dashboard/")

        request.user = SimpleNamespace(
            is_authenticated=True,
            is_superuser=True,
        )

        self.assertTrue(
            self.permission.has_permission(request, None)
        )

    def test_doctor_group_is_allowed(self):
        request = self.factory.get("/api/v1/doctors/dashboard/")

        groups = Mock()
        groups.filter.return_value.exists.return_value = True

        request.user = SimpleNamespace(
            is_authenticated=True,
            is_superuser=False,
            groups=groups,
        )

        self.assertTrue(
            self.permission.has_permission(request, None)
        )