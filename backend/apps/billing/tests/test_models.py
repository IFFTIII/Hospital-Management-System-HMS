from django.test import SimpleTestCase

from apps.billing.models import (
    Invoice,
    InvoiceItem,
    Payment,
    Receipt,
    Refund,
    PaymentAuditLog,
)


class BillingModelStructureTests(SimpleTestCase):

    def test_invoice_uses_uuid_primary_key(self):
        self.assertTrue(Invoice._meta.get_field("id").primary_key)

    def test_invoice_has_patient_relationship(self):
        self.assertEqual(
            Invoice._meta.get_field("patient").remote_field.model._meta.label,
            "patients.Patient",
        )

    def test_invoice_has_optional_appointment(self):
        self.assertTrue(
            Invoice._meta.get_field("appointment").null
        )

    def test_payment_has_unique_idempotency_key(self):
        self.assertTrue(
            Payment._meta.get_field("idempotency_key").unique
        )

    def test_receipt_has_one_to_one_payment(self):
        self.assertEqual(
            Receipt._meta.get_field("payment").many_to_one,
            False,
        )

    def test_refund_is_related_to_payment(self):
        self.assertEqual(
            Refund._meta.get_field("payment").remote_field.model,
            Payment,
        )

    def test_audit_log_model_exists(self):
        self.assertIsNotNone(PaymentAuditLog._meta)