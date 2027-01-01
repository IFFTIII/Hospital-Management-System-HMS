from django.test import SimpleTestCase

from apps.billing.constants import InvoiceStatus, InvoiceType


class InvoiceTests(SimpleTestCase):

    def test_invoice_types_are_defined(self):
        self.assertEqual(InvoiceType.CONSULTATION, "consultation")
        self.assertEqual(InvoiceType.LABORATORY, "laboratory")

    def test_invoice_statuses_are_defined(self):
        self.assertEqual(InvoiceStatus.PENDING, "pending")
        self.assertEqual(InvoiceStatus.PARTIALLY_PAID, "partially_paid")
        self.assertEqual(InvoiceStatus.PAID, "paid")
        self.assertEqual(InvoiceStatus.CANCELLED, "cancelled")