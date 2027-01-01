from django.test import SimpleTestCase

from apps.billing.models import Receipt, ReceiptReprintLog


class ReceiptTests(SimpleTestCase):

    def test_receipt_model_exists(self):
        self.assertIsNotNone(Receipt._meta)

    def test_receipt_reprint_log_exists(self):
        self.assertIsNotNone(ReceiptReprintLog._meta)

    def test_receipt_number_is_unique(self):
        self.assertTrue(
            Receipt._meta.get_field("receipt_number").unique
        )