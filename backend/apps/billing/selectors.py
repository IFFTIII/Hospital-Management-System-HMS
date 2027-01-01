
from decimal import Decimal

from django.db.models import Count, Q, Sum
from django.utils import timezone

from .constants import InvoiceStatus, PaymentStatus, RefundStatus
from .models import Invoice, Payment, Receipt, Refund


ZERO = Decimal("0.00")


def invoice_queryset():
    return (
        Invoice.objects
        .select_related("patient", "appointment", "created_by")
        .prefetch_related("items", "payments")
    )


def get_invoice(invoice_id):
    return invoice_queryset().filter(pk=invoice_id).first()


def payment_queryset():
    return (
        Payment.objects
        .select_related(
            "invoice",
            "invoice__patient",
            "received_by",
        )
    )


def receipt_queryset():
    return (
        Receipt.objects
        .select_related(
            "payment",
            "payment__invoice",
            "payment__invoice__patient",
            "issued_by",
        )
    )


def refund_queryset():
    return (
        Refund.objects
        .select_related(
            "payment",
            "payment__invoice",
            "requested_by",
            "approved_by",
            "processed_by",
        )
    )


def get_invoice_balance(invoice):
    paid = invoice.payments.filter(
        status=PaymentStatus.CONFIRMED
    ).aggregate(
        total=Sum("amount")
    )["total"] or ZERO

    return max(invoice.total - paid, ZERO)


def get_patient_billing_summary(patient_id):
    invoices = Invoice.objects.filter(patient_id=patient_id)

    paid_total = Payment.objects.filter(
        invoice__patient_id=patient_id,
        status=PaymentStatus.CONFIRMED,
    ).aggregate(
        total=Sum("amount")
    )["total"] or ZERO

    outstanding = sum(
        (
            get_invoice_balance(invoice)
            for invoice in invoices.exclude(
                status=InvoiceStatus.CANCELLED
            ).prefetch_related("payments")
        ),
        ZERO,
    )

    return {
        "invoice_count": invoices.count(),
        "paid_total": paid_total,
        "outstanding_balance": outstanding,
    }


def get_billing_dashboard_summary():
    """
    Returns real billing statistics from the database.

    Collected revenue includes confirmed payments only.
    Refunded revenue includes processed refunds only.
    Cancelled invoices are excluded from outstanding balances.
    """

    today = timezone.localdate()

    confirmed_payments = Payment.objects.filter(
        status=PaymentStatus.CONFIRMED
    )

    collected_today = confirmed_payments.filter(
        received_at__date=today
    ).aggregate(
        total=Sum("amount")
    )["total"] or ZERO

    collected_this_month = confirmed_payments.filter(
        received_at__year=today.year,
        received_at__month=today.month,
    ).aggregate(
        total=Sum("amount")
    )["total"] or ZERO

    total_collected = confirmed_payments.aggregate(
        total=Sum("amount")
    )["total"] or ZERO

    invoice_stats = Invoice.objects.aggregate(
        total=Count("id"),
        pending=Count(
            "id",
            filter=Q(status=InvoiceStatus.PENDING),
        ),
        partially_paid=Count(
            "id",
            filter=Q(status=InvoiceStatus.PARTIALLY_PAID),
        ),
        paid=Count(
            "id",
            filter=Q(status=InvoiceStatus.PAID),
        ),
        cancelled=Count(
            "id",
            filter=Q(status=InvoiceStatus.CANCELLED),
        ),
    )

    outstanding_invoices = (
        Invoice.objects
        .exclude(status=InvoiceStatus.CANCELLED)
        .annotate(
            paid_amount=Sum(
                "payments__amount",
                filter=Q(
                    payments__status=PaymentStatus.CONFIRMED
                ),
            )
        )
        .values_list("total", "paid_amount")
    )

    outstanding_balance = sum(
        (
            max(total - (paid or ZERO), ZERO)
            for total, paid in outstanding_invoices
        ),
        ZERO,
    )

    processed_refunds = Refund.objects.filter(
        status=RefundStatus.PROCESSED
    )

    total_refunded = processed_refunds.aggregate(
        total=Sum("amount")
    )["total"] or ZERO

    pending_refunds = Refund.objects.filter(
        status=RefundStatus.REQUESTED
    ).count()

    payment_count_today = confirmed_payments.filter(
        received_at__date=today
    ).count()

    return {
        "date": today,
        "total_collected": total_collected,
        "collected_today": collected_today,
        "collected_this_month": collected_this_month,
        "outstanding_balance": outstanding_balance,
        "total_refunded": total_refunded,
        "pending_refunds": pending_refunds,
        "payment_count_today": payment_count_today,
        "invoice_count": invoice_stats["total"],
        "pending_invoice_count": invoice_stats["pending"],
        "partially_paid_invoice_count": invoice_stats["partially_paid"],
        "paid_invoice_count": invoice_stats["paid"],
        "cancelled_invoice_count": invoice_stats["cancelled"],
    }
