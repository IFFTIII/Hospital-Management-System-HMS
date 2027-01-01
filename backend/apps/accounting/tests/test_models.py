from datetime import date
from django.test import TestCase
from .factories import make_user, make_period, make_account, make_journal


class AccountingModelTests(TestCase):
    def test_period_and_account_creation(self):
        period = make_period()
        account = make_account()
        self.assertLessEqual(period.start_date, period.end_date)
        self.assertEqual(account.code, "1000")

    def test_journal_number_is_generated(self):
        journal = make_journal()
        self.assertTrue(journal.entry_number.startswith("JE-"))
