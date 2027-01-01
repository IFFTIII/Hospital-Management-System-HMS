from django.test import SimpleTestCase

from apps.billing.constants import RefundStatus
from apps.billing.models import Refund


class RefundTests(SimpleTestCase):

    def test_refund_statuses_are_defined(self):
        self.assertEqual(RefundStatus.REQUESTED, "requested")
        self.assertEqual(RefundStatus.APPROVED, "approved")
        self.assertEqual(RefundStatus.REJECTED, "rejected")
        self.assertEqual(RefundStatus.PROCESSED, "processed")

    def test_refund_model_exists(self):
        self.assertIsNotNone(Refund._meta)

    def test_refund_amount_must_be_positive(self):
        constraint_names = {
            constraint.name
            for constraint in Refund._meta.constraints
        }

        self.assertIn(
            "billing_refund_amount_positive",
            constraint_names,
        )