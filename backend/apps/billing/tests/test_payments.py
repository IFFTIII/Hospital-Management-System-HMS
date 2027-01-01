from django.test import SimpleTestCase

from apps.billing.constants import PaymentMethod, PaymentStatus


class PaymentTests(SimpleTestCase):

    def test_payment_methods_are_defined(self):
        self.assertEqual(PaymentMethod.CASH, "cash")
        self.assertEqual(PaymentMethod.CARD, "card")
        self.assertEqual(
            PaymentMethod.BANK_TRANSFER,
            "bank_transfer",
        )
        self.assertEqual(PaymentMethod.ONLINE, "online")

    def test_payment_status_is_defined(self):
        self.assertEqual(PaymentStatus.CONFIRMED, "confirmed")