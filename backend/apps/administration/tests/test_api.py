from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group
from django.urls import reverse
from rest_framework.test import APITestCase

User = get_user_model()


class AdministrationAPITests(APITestCase):

    def setUp(self):
        self.admin = User.objects.create_superuser(
            email="admin@example.com",
            password="Admin-Strong-Password-123!",
        )

        self.client.force_authenticate(user=self.admin)

    def test_list_users(self):
        response = self.client.get(
            reverse("administration:user-list")
        )

        self.assertEqual(response.status_code, 200)

    def test_create_user(self):
        response = self.client.post(
            reverse("administration:user-list"),
            {
                "email": "staff@example.com",
                "password": "Staff-Strong-Password-123!",
                "first_name": "Hospital",
                "last_name": "Staff",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 201)

        self.assertTrue(
            User.objects.filter(
                email="staff@example.com"
            ).exists()
        )

    def test_list_roles(self):
        Group.objects.create(name="Receptionist")

        response = self.client.get(
            reverse("administration:role-list")
        )

        self.assertEqual(response.status_code, 200)

    def test_create_role(self):
        response = self.client.post(
            reverse("administration:role-list"),
            {
                "name": "Receptionist",
                "permission_ids": [],
            },
            format="json",
        )

        self.assertEqual(response.status_code, 201)

    def test_list_permissions(self):
        response = self.client.get(
            reverse("administration:permission-list")
        )

        self.assertEqual(response.status_code, 200)