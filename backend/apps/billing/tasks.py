"""
Billing background-task entry points.

No Celery dependency is assumed yet. When Celery is configured,
these functions can be wrapped as shared_task functions.
"""

from django.utils import timezone

from .models import Invoice
from .constants import InvoiceStatus


def get_overdue_invoice_ids(before_date=None):
    """
    Returns unpaid invoice IDs created before the supplied date.

    This is a reporting helper, not an automatic cancellation task.
    """
    before_date = before_date or timezone.now().date()

    return list(
        Invoice.objects.filter(
            status__in=[
                InvoiceStatus.PENDING,
                InvoiceStatus.PARTIALLY_PAID,
            ],
            created_at__date__lt=before_date,
        ).values_list("id", flat=True)
    )