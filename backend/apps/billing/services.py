from decimal import Decimal

from django.db import transaction
from django.db.models import Sum
from django.utils import timezone

from .constants import (
    AuditAction,
    InvoiceStatus,
    PaymentStatus,
    RefundStatus,
)
from .exceptions import (
    InvoiceAlreadyPaid,
    InvoiceNotFound,
    PaymentError,
    RefundError,
)
from .models import (
    Invoice,
    InvoiceItem,
    Payment,
    Receipt,
    ReceiptReprintLog,
    Refund,
    PaymentAuditLog,
)


def create_invoice(*, validated_data, user):
    with transaction.atomic():
        items_data = validated_data.pop("items")
        patient = validated_data.pop("patient")
        appointment = validated_data.pop("appointment", None)

        subtotal = sum(
            item["quantity"] * item["unit_price"]
            for item in items_data
        )

        discount = validated_data.get("discount", Decimal("0.00"))
        total = subtotal - discount

        invoice = Invoice.objects.create(
            patient=patient,
            appointment=appointment,
            invoice_type=validated_data["invoice_type"],
            subtotal=subtotal,
            discount=discount,
            total=total,
            notes=validated_data.get("notes", ""),
            created_by=user,
            status=InvoiceStatus.PENDING,
        )

        for item in items_data:
            InvoiceItem.objects.create(
                invoice=invoice,
                description=item["description"],
                quantity=item["quantity"],
                unit_price=item["unit_price"],
                line_total=item["quantity"] * item["unit_price"],
            )

        PaymentAuditLog.objects.create(
            invoice=invoice,
            action=AuditAction.INVOICE_CREATED,
            performed_by=user,
            description=f"Invoice {invoice.invoice_number} created.",
        )

        return invoice


def _refresh_invoice_status(invoice):
    paid_amount = invoice.payments.filter(
        status=PaymentStatus.CONFIRMED
    ).aggregate(total=Sum("amount"))["total"] or Decimal("0.00")

    if paid_amount >= invoice.total:
        invoice.status = InvoiceStatus.PAID
    elif paid_amount > 0:
        invoice.status = InvoiceStatus.PARTIALLY_PAID
    else:
        invoice.status = InvoiceStatus.PENDING

    invoice.save(update_fields=["status", "updated_at"])


def collect_payment(
    *,
    invoice_id,
    amount,
    method,
    idempotency_key,
    user,
    transaction_reference="",
):
    with transaction.atomic():
        # Lock the invoice so concurrent collection requests cannot
        # both calculate the same outstanding balance.
        try:
            invoice = Invoice.objects.select_for_update().get(pk=invoice_id)
        except Invoice.DoesNotExist:
            raise InvoiceNotFound()

        existing = Payment.objects.filter(
            idempotency_key=idempotency_key
        ).first()

        if existing:
            if (
                existing.invoice_id != invoice.pk
                or existing.amount != amount
                or existing.method != method
            ):
                raise PaymentError(
                    "This idempotency key was already used for another payment."
                )

            return existing, existing.receipt, False

        if invoice.status == InvoiceStatus.CANCELLED:
            raise PaymentError("Cannot collect payment for a cancelled invoice.")

        if invoice.status == InvoiceStatus.PAID:
            raise InvoiceAlreadyPaid()

        paid_amount = invoice.payments.filter(
            status=PaymentStatus.CONFIRMED
        ).aggregate(total=Sum("amount"))["total"] or Decimal("0.00")

        balance = invoice.total - paid_amount

        if amount > balance:
            raise PaymentError(
                f"Payment exceeds outstanding balance of {balance}."
            )

        payment = Payment.objects.create(
            invoice=invoice,
            amount=amount,
            method=method,
            status=PaymentStatus.CONFIRMED,
            idempotency_key=idempotency_key,
            transaction_reference=transaction_reference,
            received_by=user,
        )

        receipt = Receipt.objects.create(
            payment=payment,
            issued_by=user,
        )

        _refresh_invoice_status(invoice)

        # Keep the existing appointment display state aligned with
        # Billing once the consultation invoice is fully paid.
        # Billing remains the authoritative payment record.
        if (
            invoice.appointment_id
            and invoice.invoice_type == "consultation"
            and invoice.status == InvoiceStatus.PAID
        ):
            appointment = invoice.appointment
            appointment.payment_status = "paid"
            appointment.save(update_fields=["payment_status", "updated_at"])

        PaymentAuditLog.objects.create(
            invoice=invoice,
            payment=payment,
            action=AuditAction.PAYMENT_COLLECTED,
            performed_by=user,
            description=f"Payment of {amount} collected.",
            metadata={
                "method": method,
                "receipt_number": receipt.receipt_number,
            },
        )

        return payment, receipt, True


def request_refund(*, payment_id, amount, reason, user):
    with transaction.atomic():
        try:
            payment = Payment.objects.select_for_update().get(pk=payment_id)
        except Payment.DoesNotExist:
            raise RefundError("Payment not found.")

        if payment.status != PaymentStatus.CONFIRMED:
            raise RefundError("Only confirmed payments can be refunded.")

        reserved = payment.refunds.filter(
            status__in=[
                RefundStatus.REQUESTED,
                RefundStatus.APPROVED,
                RefundStatus.PROCESSED,
            ]
        ).aggregate(total=Sum("amount"))["total"] or Decimal("0.00")

        if amount <= 0 or reserved + amount > payment.amount:
            raise RefundError("Refund amount exceeds the refundable balance.")

        refund = Refund.objects.create(
            payment=payment,
            amount=amount,
            reason=reason,
            requested_by=user,
            status=RefundStatus.REQUESTED,
        )

        PaymentAuditLog.objects.create(
            invoice=payment.invoice,
            payment=payment,
            refund=refund,
            action=AuditAction.REFUND_REQUESTED,
            performed_by=user,
            description=reason,
        )

        return refund


def approve_refund(*, refund_id, user):
    with transaction.atomic():
        try:
            refund = Refund.objects.select_for_update().get(pk=refund_id)
        except Refund.DoesNotExist:
            raise RefundError("Refund not found.")

        if refund.status != RefundStatus.REQUESTED:
            raise RefundError("Only requested refunds can be approved.")

        refund.status = RefundStatus.APPROVED
        refund.approved_by = user
        refund.approved_at = timezone.now()
        refund.save(
            update_fields=["status", "approved_by", "approved_at"]
        )

        PaymentAuditLog.objects.create(
            invoice=refund.payment.invoice,
            payment=refund.payment,
            refund=refund,
            action=AuditAction.REFUND_APPROVED,
            performed_by=user,
        )

        return refund


def reject_refund(*, refund_id, user, reason=""):
    with transaction.atomic():
        try:
            refund = Refund.objects.select_for_update().get(pk=refund_id)
        except Refund.DoesNotExist:
            raise RefundError("Refund not found.")

        if refund.status != RefundStatus.REQUESTED:
            raise RefundError("Only requested refunds can be rejected.")

        refund.status = RefundStatus.REJECTED
        refund.approved_by = user
        refund.approved_at = timezone.now()
        refund.save(
            update_fields=["status", "approved_by", "approved_at"]
        )

        PaymentAuditLog.objects.create(
            invoice=refund.payment.invoice,
            payment=refund.payment,
            refund=refund,
            action=AuditAction.REFUND_REJECTED,
            performed_by=user,
            description=reason,
        )

        return refund


def process_refund(*, refund_id, user):
    """
    Records that an approved refund has been processed.

    This is a manual-payment workflow. For an online gateway,
    the actual provider refund must be completed and verified
    before this service is called.
    """
    with transaction.atomic():
        try:
            refund = Refund.objects.select_for_update().get(pk=refund_id)
        except Refund.DoesNotExist:
            raise RefundError("Refund not found.")

        if refund.status != RefundStatus.APPROVED:
            raise RefundError("Refund must be approved before processing.")

        refund.status = RefundStatus.PROCESSED
        refund.processed_by = user
        refund.processed_at = timezone.now()
        refund.save(
            update_fields=["status", "processed_by", "processed_at"]
        )

        PaymentAuditLog.objects.create(
            invoice=refund.payment.invoice,
            payment=refund.payment,
            refund=refund,
            action=AuditAction.REFUND_PROCESSED,
            performed_by=user,
            description=f"Refund of {refund.amount} processed.",
        )

        return refund


def record_receipt_reprint(*, receipt_id, reason, user):
    with transaction.atomic():
        try:
            receipt = Receipt.objects.select_for_update().get(pk=receipt_id)
        except Receipt.DoesNotExist:
            raise PaymentError("Receipt not found.")

        log = ReceiptReprintLog.objects.create(
            receipt=receipt,
            printed_by=user,
            reason=reason,
        )

        PaymentAuditLog.objects.create(
            invoice=receipt.payment.invoice,
            payment=receipt.payment,
            action=AuditAction.RECEIPT_REPRINTED,
            performed_by=user,
            description=reason,
            metadata={"receipt_number": receipt.receipt_number},
        )

        return log