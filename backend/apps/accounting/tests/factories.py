
from datetime import date
from decimal import Decimal

from django.contrib.auth import get_user_model

from ..models import Account, AccountingPeriod, JournalEntry, JournalLine


def make_user():
    User = get_user_model()

    return User.objects.create_user(
        email="accounting-test@example.com",
        password="test-password",
    )


def make_period():
    return AccountingPeriod.objects.create(
        name="FY 2027",
        start_date=date(2027, 1, 1),
        end_date=date(2027, 12, 31),
    )


def make_account(
    code="1000",
    name="Cash",
    account_type="asset",
    normal_balance="debit",
):
    return Account.objects.create(
        code=code,
        name=name,
        account_type=account_type,
        normal_balance=normal_balance,
    )


def make_journal(user=None, period=None, lines=None):
    user = user or make_user()
    period = period or make_period()

    journal = JournalEntry.objects.create(
        entry_date=date(2027, 1, 1),
        description="Test journal",
        period=period,
        created_by=user,
    )

    if lines:
        JournalLine.objects.bulk_create([
            JournalLine(
                journal=journal,
                account=account,
                debit=Decimal(debit),
                credit=Decimal(credit),
            )
            for account, debit, credit in lines
        ])

    return journal
