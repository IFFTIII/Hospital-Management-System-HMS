from django.test import SimpleTestCase

from apps.billing.views import (
    InvoiceViewSet,
    PaymentViewSet,
    ReceiptViewSet,
    RefundViewSet,
    PatientBillingViewSet,
)


class BillingViewTests(SimpleTestCase):

    def test_invoice_viewset_exists(self):
        self.assertTrue(InvoiceViewSet)

    def test_payment_viewset_exists(self):
        self.assertTrue(PaymentViewSet)

    def test_receipt_viewset_exists(self):
        self.assertTrue(ReceiptViewSet)

    def test_refund_viewset_exists(self):
        self.assertTrue(RefundViewSet)

    def test_patient_billing_viewset_exists(self):
        self.assertTrue(PatientBillingViewSet)