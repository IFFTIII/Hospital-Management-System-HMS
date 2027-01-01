from django.test import TestCase
from ..constants import JournalStatus
from ..exceptions import UnbalancedJournalError
from ..services import post_journal, close_period, reverse_journal
from .factories import make_user, make_period, make_account, make_journal


class AccountingServiceTests(TestCase):
    def test_post_balanced_journal(self):
        user = make_user()
        period = make_period()
        cash = make_account("1000", "Cash")
        revenue = make_account("4000", "Revenue", "revenue", "credit")
        journal = make_journal(user, period, [(cash, "100.00", "0.00"), (revenue, "0.00", "100.00")])
        posted = post_journal(journal.pk, user)
        self.assertEqual(posted.status, JournalStatus.POSTED)

    def test_reversal_is_created_as_draft(self):
        user = make_user()
        period = make_period()
        cash = make_account("1000", "Cash")
        revenue = make_account("4000", "Revenue", "revenue", "credit")
        journal = make_journal(user, period, [(cash, "100.00", "0.00"), (revenue, "0.00", "100.00")])
        post_journal(journal.pk, user)
        reversal = reverse_journal(journal.pk, user)
        self.assertEqual(reversal.status, JournalStatus.DRAFT)
