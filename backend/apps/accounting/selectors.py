
from decimal import Decimal

from django.db.models import Sum
from django.db.models.functions import Coalesce

from .constants import (
    AccountType,
    JournalStatus,
    PeriodStatus,
    TransactionType,
)
from .models import (
    Account,
    AccountingPeriod,
    BankReconciliation,
    CashBankAccount,
    JournalEntry,
)


ZERO = Decimal("0.00")


def account_queryset():
    return (
        Account.objects
        .select_related("parent")
        .prefetch_related("children")
    )


def journal_queryset():
    return (
        JournalEntry.objects
        .select_related("period", "created_by", "posted_by")
        .prefetch_related("lines__account")
    )


def cash_bank_queryset():
    return (
        CashBankAccount.objects
        .select_related("ledger_account")
        .prefetch_related("transactions")
    )


def ledger_lines(account_id=None, start_date=None, end_date=None):
    qs = (
        JournalEntry.objects
        .filter(status=JournalStatus.POSTED)
        .prefetch_related("lines__account")
    )

    if start_date:
        qs = qs.filter(entry_date__gte=start_date)

    if end_date:
        qs = qs.filter(entry_date__lte=end_date)

    entries = []

    for journal in qs.order_by("entry_date", "created_at"):
        for line in journal.lines.all():
            if account_id and str(line.account_id) != str(account_id):
                continue

            entries.append({
                "journal_id": journal.id,
                "entry_number": journal.entry_number,
                "entry_date": journal.entry_date,
                "description": journal.description,
                "account_id": line.account_id,
                "account_code": line.account.code,
                "account_name": line.account.name,
                "debit": line.debit,
                "credit": line.credit,
            })

    return entries


def trial_balance(as_of=None):
    accounts = (
        Account.objects
        .filter(is_active=True)
        .order_by("code")
    )

    result = []

    for account in accounts:
        lines = JournalEntry.objects.filter(
            status=JournalStatus.POSTED,
            lines__account=account,
        )

        if as_of:
            lines = lines.filter(entry_date__lte=as_of)

        totals = lines.aggregate(
            debit=Coalesce(
                Sum("lines__debit"),
                ZERO,
            ),
            credit=Coalesce(
                Sum("lines__credit"),
                ZERO,
            ),
        )

        debit = totals["debit"]
        credit = totals["credit"]

        balance = (
            debit - credit
            if account.normal_balance == "debit"
            else credit - debit
        )

        result.append({
            "account_id": account.id,
            "code": account.code,
            "name": account.name,
            "account_type": account.account_type,
            "debit": debit,
            "credit": credit,
            "balance": balance,
        })

    return result


def dashboard_summary():
    # Calculate balances using posted journal entries.
    balances = trial_balance()

    # Group account balances by account type.
    totals = {
        AccountType.ASSET: ZERO,
        AccountType.LIABILITY: ZERO,
        AccountType.REVENUE: ZERO,
        AccountType.EXPENSE: ZERO,
    }

    account_balances = {}

    for row in balances:
        account_type = row["account_type"]
        balance = row["balance"]

        account_balances[str(row["account_id"])] = balance

        if account_type in totals:
            totals[account_type] += balance

    # Identify active cash and bank ledger accounts.
    cash_bank_accounts = (
        CashBankAccount.objects
        .filter(is_active=True)
        .select_related("ledger_account")
    )

    cash_balance = ZERO
    bank_balance = ZERO

    for cash_bank_account in cash_bank_accounts:
        ledger_account_id = str(
            cash_bank_account.ledger_account_id
        )

        balance = account_balances.get(
            ledger_account_id,
            ZERO,
        )

        if cash_bank_account.transaction_type == TransactionType.CASH:
            cash_balance += balance

        elif cash_bank_account.transaction_type == TransactionType.BANK:
            bank_balance += balance

    # Count journals that have not been posted.
    unposted_journals = JournalEntry.objects.filter(
        status=JournalStatus.DRAFT
    ).count()

    posted_journals = JournalEntry.objects.filter(
        status=JournalStatus.POSTED
    ).count()

    # Count accounting periods that remain open.
    open_periods = AccountingPeriod.objects.filter(
        status=PeriodStatus.OPEN
    ).count()

    # Existing dashboard information.
    active_accounts = Account.objects.filter(
        is_active=True
    ).count()

    accounting_periods = AccountingPeriod.objects.count()

    pending_reconciliations = BankReconciliation.objects.filter(
        status="draft"
    ).count()

    return {
        # Financial totals
        "total_assets": totals[AccountType.ASSET],
        "total_liabilities": totals[AccountType.LIABILITY],
        "total_income": totals[AccountType.REVENUE],
        "total_expenses": totals[AccountType.EXPENSE],
        "cash_balance": cash_balance,
        "bank_balance": bank_balance,

        # Journal and period statistics
        "unposted_journals": unposted_journals,
        "open_periods": open_periods,

        # Backward-compatible dashboard fields
        "active_accounts": active_accounts,
        "posted_journals": posted_journals,
        "draft_journals": unposted_journals,
        "accounting_periods": accounting_periods,
        "pending_reconciliations": pending_reconciliations,
    }
