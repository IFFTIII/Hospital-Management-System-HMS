from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group, Permission
from django.test import TestCase

from apps.administration.services import (
    DuplicateRoleError,
    DuplicateUserError,
    InvalidAdministrationOperation,
    create_role,
    create_user,
    deactivate_user,
    update_role,
)

User = get_user_model()


class AdministrationServiceTests(TestCase):

    def setUp(self):
        self.admin = User.objects.create_superuser(
            email="admin@example.com",
            password="Admin-Strong-Password-123!",
        )

    def test_create_staff_user(self):
        user = create_user(
            actor=self.admin,
            email="staff@example.com",
            password="Staff-Strong-Password-123!",
            first_name="Hospital",
            last_name="Staff",
        )

        self.assertEqual(user.email, "staff@example.com")
        self.assertTrue(user.is_active)
        self.assertFalse(user.is_superuser)
        self.assertFalse(user.is_staff)

    def test_duplicate_user_is_rejected(self):
        create_user(
            actor=self.admin,
            email="staff@example.com",
            password="Staff-Strong-Password-123!",
        )

        with self.assertRaises(DuplicateUserError):
            create_user(
                actor=self.admin,
                email="STAFF@example.com",
                password="Another-Strong-Password-123!",
            )

    def test_create_role(self):
        role = create_role(
            actor=self.admin,
            name="Receptionist",
        )

        self.assertEqual(role.name, "Receptionist")

    def test_duplicate_role_is_rejected(self):
        create_role(
            actor=self.admin,
            name="Receptionist",
        )

        with self.assertRaises(DuplicateRoleError):
            create_role(
                actor=self.admin,
                name="RECEPTIONIST",
            )

    def test_update_role(self):
        role = Group.objects.create(name="Old Role")

        updated = update_role(
            actor=self.admin,
            role=role,
            name="New Role",
        )

        self.assertEqual(updated.name, "New Role")

    def test_deactivate_user(self):
        user = User.objects.create_user(
            email="staff@example.com",
            password="Staff-Strong-Password-123!",
        )

        deactivate_user(user=user)

        user.refresh_from_db()

        self.assertFalse(user.is_active)

    def test_superuser_cannot_be_deactivated(self):
        with self.assertRaises(InvalidAdministrationOperation):
            deactivate_user(user=self.admin)