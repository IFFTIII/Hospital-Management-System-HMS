from decimal import Decimal

from django.test import SimpleTestCase

from apps.billing.services import (
    create_invoice,
    collect_payment,
    request_refund,
    approve_refund,
    process_refund,
)


class BillingServiceStructureTests(SimpleTestCase):

    def test_invoice_service_exists(self):
        self.assertTrue(callable(create_invoice))

    def test_payment_service_exists(self):
        self.assertTrue(callable(collect_payment))

    def test_refund_request_service_exists(self):
        self.assertTrue(callable(request_refund))

    def test_refund_approval_service_exists(self):
        self.assertTrue(callable(approve_refund))

    def test_refund_processing_service_exists(self):
        self.assertTrue(callable(process_refund))