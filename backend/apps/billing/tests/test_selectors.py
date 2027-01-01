from django.test import SimpleTestCase

from apps.billing.selectors import (
    invoice_queryset,
    payment_queryset,
    receipt_queryset,
    refund_queryset,
    get_invoice_balance,
    get_patient_billing_summary,
)


class BillingSelectorTests(SimpleTestCase):

    def test_selector_functions_exist(self):
        selectors = [
            invoice_queryset,
            payment_queryset,
            receipt_queryset,
            refund_queryset,
            get_invoice_balance,
            get_patient_billing_summary,
        ]

        for selector in selectors:
            self.assertTrue(callable(selector))