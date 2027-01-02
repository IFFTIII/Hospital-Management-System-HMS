
from django.contrib.auth import get_user_model
from django.test import RequestFactory, TestCase

from common.audit.models import AuditLog
from common.audit.services import (
    log_audit_event,
    log_user_created,
    log_user_deactivated,
    log_user_activated,
    log_user_updated,
)


User = get_user_model()


class AuditLogServiceTests(TestCase):

    def setUp(self):
        self.user = User.objects.create_user(
            email="admin@example.com",
            password="TestPassword123!",
        )

        self.target_user = User.objects.create_user(
            email="staff@example.com",
            password="TestPassword123!",
        )

        self.factory = RequestFactory()

    def test_log_audit_event(self):
        log = log_audit_event(
            actor=self.user,
            action=AuditLog.Action.CREATE,
            object_type="User",
            object_id=self.target_user.pk,
            description="Created user",
            metadata={
                "email": self.target_user.email,
            },
        )

        self.assertEqual(log.actor, self.user)
        self.assertEqual(log.action, "CREATE")

    def test_log_audit_event_from_request(self):
        request = self.factory.post(
            "/api/v1/administration/users/"
        )
        request.user = self.user
        request.META["HTTP_USER_AGENT"] = "HMS Test Client"

        log = log_audit_event(
            action=AuditLog.Action.CREATE,
            object_type="User",
            request=request,
        )

        self.assertEqual(log.actor, self.user)
        self.assertEqual(log.user_agent, "HMS Test Client")

    def test_log_user_created(self):
        log = log_user_created(
            actor=self.user,
            user=self.target_user,
        )

        self.assertEqual(log.action, "CREATE")
        self.assertEqual(log.object_type, "User")

    def test_log_user_updated(self):
        log = log_user_updated(
            actor=self.user,
            user=self.target_user,
            changed_fields=["first_name", "email"],
        )

        self.assertEqual(log.action, "UPDATE")
        self.assertEqual(
            log.metadata["changed_fields"],
            ["first_name", "email"],
        )

    def test_log_user_deactivated(self):
        log = log_user_deactivated(
            actor=self.user,
            user=self.target_user,
        )

        self.assertEqual(
            log.action,
            "DEACTIVATE",
        )

    def test_log_user_activated(self):
        log = log_user_activated(
            actor=self.user,
            user=self.target_user,
        )

        self.assertEqual(
            log.action,
            "ACTIVATE",
        )

    def test_metadata_must_be_dictionary(self):
        with self.assertRaises(ValueError):
            log_audit_event(
                actor=self.user,
                action=AuditLog.Action.CREATE,
                object_type="User",
                metadata=["invalid"],
            )

    def test_object_type_is_required(self):
        with self.assertRaises(ValueError):
            log_audit_event(
                actor=self.user,
                action=AuditLog.Action.CREATE,
                object_type="",
            )
