from decimal import Decimal

from django.test import SimpleTestCase

from apps.billing.serializers import (
    InvoiceCreateSerializer,
    PaymentCollectionSerializer,
    RefundRequestSerializer,
)


class BillingSerializerTests(SimpleTestCase):

    def test_payment_requires_positive_amount(self):
        serializer = PaymentCollectionSerializer(data={
            "invoice_id": "11111111-1111-1111-1111-111111111111",
            "amount": "0.00",
            "method": "cash",
            "idempotency_key": "test-payment-001",
        })

        self.assertFalse(serializer.is_valid())

    def test_payment_accepts_valid_amount(self):
        serializer = PaymentCollectionSerializer(data={
            "invoice_id": "11111111-1111-1111-1111-111111111111",
            "amount": "500.00",
            "method": "cash",
            "idempotency_key": "test-payment-002",
        })

        self.assertTrue(serializer.is_valid())

    def test_refund_requires_reason(self):
        serializer = RefundRequestSerializer(data={
            "payment_id": "11111111-1111-1111-1111-111111111111",
            "amount": "100.00",
        })

        self.assertFalse(serializer.is_valid())

    def test_invoice_create_serializer_exists(self):
        self.assertTrue(InvoiceCreateSerializer)