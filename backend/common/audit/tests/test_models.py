
from django.contrib.auth import get_user_model
from django.test import TestCase

from common.audit.models import AuditLog


User = get_user_model()


class AuditLogModelTests(TestCase):

    def setUp(self):
        self.user = User.objects.create_user(
            email="audit@example.com",
            password="TestPassword123!",
        )

    def test_create_audit_log(self):
        log = AuditLog.objects.create(
            actor=self.user,
            action=AuditLog.Action.CREATE,
            object_type="User",
            object_id=str(self.user.pk),
            description="Test user created",
            metadata={
                "email": self.user.email,
            },
        )

        self.assertEqual(log.actor, self.user)
        self.assertEqual(log.action, "CREATE")
        self.assertEqual(log.object_type, "User")
        self.assertEqual(
            log.metadata["email"],
            self.user.email,
        )

    def test_audit_log_has_uuid_primary_key(self):
        log = AuditLog.objects.create(
            actor=self.user,
            action=AuditLog.Action.VIEW,
            object_type="Patient",
        )

        self.assertIsNotNone(log.pk)

    def test_audit_log_actor_can_be_null(self):
        log = AuditLog.objects.create(
            actor=None,
            action=AuditLog.Action.OTHER,
            object_type="System",
            description="System event",
        )

        self.assertIsNone(log.actor)

    def test_audit_metadata_must_be_dictionary(self):
        log = AuditLog(
            action=AuditLog.Action.CREATE,
            object_type="User",
            metadata=["invalid"],
        )

        with self.assertRaises(ValueError):
            log.save()

    def test_audit_log_string_representation(self):
        log = AuditLog.objects.create(
            actor=self.user,
            action=AuditLog.Action.CREATE,
            object_type="User",
        )

        self.assertIn(
            self.user.email,
            str(log),
        )

    def test_audit_log_cannot_be_deleted_by_instance(self):
        log = AuditLog.objects.create(
            actor=self.user,
            action=AuditLog.Action.CREATE,
            object_type="User",
        )

        with self.assertRaises(RuntimeError):
            log.delete()

        self.assertTrue(
            AuditLog.objects.filter(pk=log.pk).exists()
        )
