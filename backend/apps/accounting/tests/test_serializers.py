from django.test import TestCase
from rest_framework.exceptions import ValidationError
from ..serializers import JournalEntrySerializer
from .factories import make_user, make_period, make_account


class JournalSerializerTests(TestCase):
    def test_rejects_unbalanced_journal(self):
        user = make_user()
        period = make_period()
        debit_account = make_account("1000", "Cash")
        credit_account = make_account("4000", "Revenue", "revenue", "credit")
        serializer = JournalEntrySerializer(data={
            "entry_date": "2027-01-01", "description": "Test",
            "period": str(period.pk),
            "lines": [
                {"account": str(debit_account.pk), "debit": "100.00", "credit": "0.00"},
                {"account": str(credit_account.pk), "debit": "0.00", "credit": "90.00"},
            ],
        })
        self.assertFalse(serializer.is_valid())
