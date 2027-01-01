import uuid
from decimal import Decimal

from django.conf import settings
from django.core.validators import MinValueValidator
from django.db import models
from django.utils import timezone

from .constants import (
    AccountType, JournalStatus, NormalBalance, PeriodStatus,
    ReconciliationStatus, TransactionType,
)


class TimestampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class AccountingPeriod(TimestampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=100)
    start_date = models.DateField()
    end_date = models.DateField()
    status = models.CharField(max_length=12, choices=PeriodStatus.choices, default=PeriodStatus.OPEN)
    closed_at = models.DateTimeField(null=True, blank=True)
    closed_by = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True,
                                  on_delete=models.PROTECT, related_name="closed_accounting_periods")

    class Meta:
        ordering = ("-start_date",)
        constraints = [
            models.CheckConstraint(condition=models.Q(end_date__gte=models.F("start_date")),
                                   name="accounting_period_valid_dates"),
        ]

    def __str__(self):
        return self.name


class Account(TimestampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    code = models.CharField(max_length=30, unique=True)
    name = models.CharField(max_length=150)
    account_type = models.CharField(max_length=12, choices=AccountType.choices)
    normal_balance = models.CharField(max_length=6, choices=NormalBalance.choices)
    parent = models.ForeignKey("self", null=True, blank=True, on_delete=models.PROTECT,
                               related_name="children")
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    is_system = models.BooleanField(default=False)

    class Meta:
        ordering = ("code",)
        indexes = [models.Index(fields=("account_type", "is_active"))]

    def __str__(self):
        return f"{self.code} - {self.name}"


class JournalEntry(TimestampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    entry_number = models.CharField(max_length=40, unique=True, blank=True)
    entry_date = models.DateField(default=timezone.localdate)
    description = models.CharField(max_length=255)
    reference = models.CharField(max_length=100, blank=True)
    status = models.CharField(max_length=12, choices=JournalStatus.choices, default=JournalStatus.DRAFT)
    period = models.ForeignKey(AccountingPeriod, on_delete=models.PROTECT, related_name="journal_entries")
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT,
                                   related_name="created_journal_entries")
    posted_by = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True,
                                  on_delete=models.PROTECT, related_name="posted_journal_entries")
    posted_at = models.DateTimeField(null=True, blank=True)
    reversal_of = models.OneToOneField("self", null=True, blank=True, on_delete=models.PROTECT,
                                       related_name="reversal_entry")

    class Meta:
        ordering = ("-entry_date", "-created_at")
        indexes = [models.Index(fields=("entry_date", "status")),
                   models.Index(fields=("period", "status"))]

    def save(self, *args, **kwargs):
        if not self.entry_number:
            self.entry_number = f"JE-{uuid.uuid4().hex[:12].upper()}"
        super().save(*args, **kwargs)

    def __str__(self):
        return self.entry_number or str(self.pk)


class JournalLine(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    journal = models.ForeignKey(JournalEntry, on_delete=models.CASCADE, related_name="lines")
    account = models.ForeignKey(Account, on_delete=models.PROTECT, related_name="journal_lines")
    description = models.CharField(max_length=255, blank=True)
    debit = models.DecimalField(max_digits=14, decimal_places=2, default=Decimal("0.00"),
                                validators=[MinValueValidator(Decimal("0.00"))])
    credit = models.DecimalField(max_digits=14, decimal_places=2, default=Decimal("0.00"),
                                 validators=[MinValueValidator(Decimal("0.00"))])

    class Meta:
        constraints = [
            models.CheckConstraint(condition=models.Q(debit__gte=0), name="journal_line_debit_nonnegative"),
            models.CheckConstraint(condition=models.Q(credit__gte=0), name="journal_line_credit_nonnegative"),
            models.CheckConstraint(
                condition=(models.Q(debit__gt=0, credit=0) | models.Q(credit__gt=0, debit=0)),
                name="journal_line_exactly_one_side",
            ),
        ]


class CashBankAccount(TimestampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name = models.CharField(max_length=120)
    transaction_type = models.CharField(max_length=8, choices=TransactionType.choices)
    ledger_account = models.OneToOneField(Account, on_delete=models.PROTECT, related_name="cash_bank_profile")
    institution_name = models.CharField(max_length=150, blank=True)
    account_number_last4 = models.CharField(max_length=4, blank=True)
    opening_balance = models.DecimalField(max_digits=14, decimal_places=2, default=Decimal("0.00"))
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class CashBankTransaction(TimestampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    cash_bank_account = models.ForeignKey(CashBankAccount, on_delete=models.PROTECT,
                                          related_name="transactions")
    transaction_date = models.DateField(default=timezone.localdate)
    description = models.CharField(max_length=255)
    reference = models.CharField(max_length=100, blank=True)
    amount = models.DecimalField(max_digits=14, decimal_places=2,
                                 validators=[MinValueValidator(Decimal("0.01"))])
    is_inflow = models.BooleanField()
    journal = models.ForeignKey(JournalEntry, null=True, blank=True, on_delete=models.PROTECT,
                                related_name="cash_bank_transactions")
    reconciled = models.BooleanField(default=False)

    class Meta:
        ordering = ("-transaction_date", "-created_at")
        constraints = [models.CheckConstraint(condition=models.Q(amount__gt=0),
                                               name="cash_bank_transaction_amount_positive")]


class BankReconciliation(TimestampedModel):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    cash_bank_account = models.ForeignKey(CashBankAccount, on_delete=models.PROTECT,
                                          related_name="reconciliations")
    statement_start = models.DateField()
    statement_end = models.DateField()
    statement_closing_balance = models.DecimalField(max_digits=14, decimal_places=2)
    book_closing_balance = models.DecimalField(max_digits=14, decimal_places=2)
    difference = models.DecimalField(max_digits=14, decimal_places=2, default=Decimal("0.00"))
    status = models.CharField(max_length=12, choices=ReconciliationStatus.choices,
                              default=ReconciliationStatus.DRAFT)
    completed_by = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True,
                                     on_delete=models.PROTECT, related_name="completed_reconciliations")
    completed_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ("-statement_end",)
        constraints = [models.CheckConstraint(condition=models.Q(statement_end__gte=models.F("statement_start")),
                                               name="reconciliation_valid_dates")]


class AccountingAuditLog(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    actor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT,
                              related_name="accounting_audit_events")
    action = models.CharField(max_length=80)
    object_type = models.CharField(max_length=80)
    object_id = models.CharField(max_length=80)
    description = models.TextField(blank=True)
    metadata = models.JSONField(default=dict, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("-created_at",)
        indexes = [models.Index(fields=("object_type", "object_id")),
                   models.Index(fields=("created_at",))]
