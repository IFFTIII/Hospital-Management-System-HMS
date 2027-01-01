from decimal import Decimal

from django.db import transaction
from django.utils import timezone

from .constants import JournalStatus, PeriodStatus, ReconciliationStatus
from .exceptions import ClosedPeriodError, ImmutableJournalError, UnbalancedJournalError
from .models import (
    AccountingAuditLog, AccountingPeriod, BankReconciliation, JournalEntry, JournalLine,
)


def audit(actor, action, instance, description="", metadata=None):
    AccountingAuditLog.objects.create(
        actor=actor, action=action, object_type=instance.__class__.__name__,
        object_id=str(instance.pk), description=description, metadata=metadata or {},
    )


@transaction.atomic
def post_journal(journal_id, actor):
    journal = JournalEntry.objects.select_for_update().select_related("period").get(pk=journal_id)
    if journal.status != JournalStatus.DRAFT:
        raise ImmutableJournalError("Only draft journals can be posted.")
    period = AccountingPeriod.objects.select_for_update().get(pk=journal.period_id)
    if period.status != PeriodStatus.OPEN:
        raise ClosedPeriodError()
    if not (period.start_date <= journal.entry_date <= period.end_date):
        raise ClosedPeriodError("Journal date is outside the selected accounting period.")
    lines = list(JournalLine.objects.filter(journal=journal))
    debit = sum((line.debit for line in lines), Decimal("0.00"))
    credit = sum((line.credit for line in lines), Decimal("0.00"))
    if len(lines) < 2 or debit <= 0 or debit != credit:
        raise UnbalancedJournalError()
    journal.status = JournalStatus.POSTED
    journal.posted_by = actor
    journal.posted_at = timezone.now()
    journal.save(update_fields=("status", "posted_by", "posted_at", "updated_at"))
    audit(actor, "journal.posted", journal, "Journal entry posted.")
    return journal


@transaction.atomic
def close_period(period_id, actor):
    period = AccountingPeriod.objects.select_for_update().get(pk=period_id)
    if period.status != PeriodStatus.OPEN:
        raise ClosedPeriodError("Accounting period is already closed.")
    drafts = JournalEntry.objects.filter(period=period, status=JournalStatus.DRAFT).exists()
    if drafts:
        raise ClosedPeriodError("Post or remove draft journals before closing this period.")
    period.status = PeriodStatus.CLOSED
    period.closed_by = actor
    period.closed_at = timezone.now()
    period.save(update_fields=("status", "closed_by", "closed_at", "updated_at"))
    audit(actor, "period.closed", period, "Accounting period closed.")
    return period


@transaction.atomic
def complete_reconciliation(reconciliation_id, actor):
    reconciliation = BankReconciliation.objects.select_for_update().get(pk=reconciliation_id)
    if reconciliation.status != ReconciliationStatus.DRAFT:
        raise ValueError("Only draft reconciliations can be completed.")
    reconciliation.difference = (
        reconciliation.statement_closing_balance - reconciliation.book_closing_balance
    )
    reconciliation.status = ReconciliationStatus.COMPLETED
    reconciliation.completed_by = actor
    reconciliation.completed_at = timezone.now()
    reconciliation.save(update_fields=("difference", "status", "completed_by", "completed_at", "updated_at"))
    audit(actor, "reconciliation.completed", reconciliation, "Bank reconciliation completed.")
    return reconciliation


@transaction.atomic
def reverse_journal(journal_id, actor, description=None):
    original = JournalEntry.objects.select_for_update().prefetch_related("lines").get(pk=journal_id)
    if original.status != JournalStatus.POSTED:
        raise ImmutableJournalError("Only posted journals can be reversed.")
    if hasattr(original, "reversal_entry"):
        raise ImmutableJournalError("This journal has already been reversed.")
    reversal = JournalEntry.objects.create(
        entry_date=timezone.localdate(), description=description or f"Reversal of {original.entry_number}",
        reference=original.entry_number, period=original.period, created_by=actor, reversal_of=original,
    )
    JournalLine.objects.bulk_create([
        JournalLine(journal=reversal, account=line.account, description=f"Reversal: {line.description}",
                    debit=line.credit, credit=line.debit)
        for line in original.lines.all()
    ])
    # The reversal remains a draft and must be posted through the normal posting workflow.
    audit(actor, "journal.reversal_created", reversal, "Reversal journal created.",
          {"reverses": str(original.pk)})
    return reversal
