from django.contrib.auth import get_user_model
from django.test import TestCase
from rest_framework.test import APIRequestFactory

from apps.administration.permissions import (
    CanAddUsers,
    CanViewUsers,
)

User = get_user_model()


class AdministrationPermissionTests(TestCase):

    def setUp(self):
        self.factory = APIRequestFactory()

        self.admin = User.objects.create_superuser(
            email="admin@example.com",
            password="Admin-Strong-Password-123!",
        )

        self.staff = User.objects.create_user(
            email="staff@example.com",
            password="Staff-Strong-Password-123!",
        )

    def test_superuser_can_view_users(self):
        request = self.factory.get("/api/v1/administration/users/")
        request.user = self.admin

        self.assertTrue(
            CanViewUsers().has_permission(request, None)
        )

    def test_superuser_can_add_users(self):
        request = self.factory.post("/api/v1/administration/users/")
        request.user = self.admin

        self.assertTrue(
            CanAddUsers().has_permission(request, None)
        )

    def test_regular_user_cannot_view_users(self):
        request = self.factory.get("/api/v1/administration/users/")
        request.user = self.staff

        self.assertFalse(
            CanViewUsers().has_permission(request, None)
        )

    def test_regular_user_cannot_add_users(self):
        request = self.factory.post("/api/v1/administration/users/")
        request.user = self.staff

        self.assertFalse(
            CanAddUsers().has_permission(request, None)
        )