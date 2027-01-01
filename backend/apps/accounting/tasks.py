from django.utils import timezone

from .models import AccountingPeriod, JournalEntry
from .constants import JournalStatus, PeriodStatus


def get_open_periods():
    today = timezone.localdate()
    return AccountingPeriod.objects.filter(status=PeriodStatus.OPEN,
                                            start_date__lte=today, end_date__gte=today)


def get_unposted_journal_ids(period_id=None):
    qs = JournalEntry.objects.filter(status=JournalStatus.DRAFT)
    if period_id:
        qs = qs.filter(period_id=period_id)
    return list(qs.values_list("id", flat=True))
