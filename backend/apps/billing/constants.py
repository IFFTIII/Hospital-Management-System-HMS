from django.db import models


class InvoiceType(models.TextChoices):
    CONSULTATION = "consultation", "Consultation"
    LABORATORY = "laboratory", "Laboratory"
    OTHER = "other", "Other"


class InvoiceStatus(models.TextChoices):
    PENDING = "pending", "Pending"
    PARTIALLY_PAID = "partially_paid", "Partially Paid"
    PAID = "paid", "Paid"
    CANCELLED = "cancelled", "Cancelled"


class PaymentMethod(models.TextChoices):
    CASH = "cash", "Cash"
    CARD = "card", "Card"
    BANK_TRANSFER = "bank_transfer", "Bank Transfer"
    ONLINE = "online", "Online"


class PaymentStatus(models.TextChoices):
    CONFIRMED = "confirmed", "Confirmed"
    FAILED = "failed", "Failed"
    REVERSED = "reversed", "Reversed"


class RefundStatus(models.TextChoices):
    REQUESTED = "requested", "Requested"
    APPROVED = "approved", "Approved"
    REJECTED = "rejected", "Rejected"
    PROCESSED = "processed", "Processed"


class AuditAction(models.TextChoices):
    INVOICE_CREATED = "invoice_created", "Invoice Created"
    PAYMENT_COLLECTED = "payment_collected", "Payment Collected"
    REFUND_REQUESTED = "refund_requested", "Refund Requested"
    REFUND_APPROVED = "refund_approved", "Refund Approved"
    REFUND_REJECTED = "refund_rejected", "Refund Rejected"
    REFUND_PROCESSED = "refund_processed", "Refund Processed"
    RECEIPT_REPRINTED = "receipt_reprinted", "Receipt Reprinted"