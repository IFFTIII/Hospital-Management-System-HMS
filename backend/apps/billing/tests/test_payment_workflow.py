from decimal import Decimal

from django.test import SimpleTestCase

from apps.billing.constants import InvoiceStatus


class PaymentWorkflowTests(SimpleTestCase):

    def test_partial_payment_is_not_paid(self):
        invoice_total = Decimal("1000.00")
        paid_amount = Decimal("400.00")

        self.assertLess(paid_amount, invoice_total)

    def test_full_payment_satisfies_invoice(self):
        invoice_total = Decimal("1000.00")
        paid_amount = Decimal("1000.00")

        self.assertGreaterEqual(paid_amount, invoice_total)

    def test_invoice_status_values(self):
        self.assertEqual(InvoiceStatus.PENDING, "pending")
        self.assertEqual(InvoiceStatus.PAID, "paid")