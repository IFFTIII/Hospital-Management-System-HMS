from django.test import SimpleTestCase

from apps.billing.permissions import BillingPermission


class BillingPermissionTests(SimpleTestCase):

    def test_permission_class_exists(self):
        self.assertTrue(BillingPermission)

    def test_unauthenticated_user_is_denied(self):
        class AnonymousUser:
            is_authenticated = False
            is_superuser = False

        class DummyView:
            action = "list"

        permission = BillingPermission()

        request = type("Request", (), {
            "user": AnonymousUser(),
        })()

        self.assertFalse(
            permission.has_permission(request, DummyView())
        )