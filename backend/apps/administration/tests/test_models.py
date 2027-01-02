from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group, Permission
from django.test import TestCase

User = get_user_model()


class AdministrationModelTests(TestCase):

    def test_existing_user_model_is_available(self):
        self.assertIsNotNone(User)

    def test_django_group_model_is_available(self):
        group = Group.objects.create(name="Receptionist")

        self.assertEqual(group.name, "Receptionist")

    def test_django_permission_model_is_available(self):
        self.assertTrue(
            hasattr(Permission, "objects")
        )