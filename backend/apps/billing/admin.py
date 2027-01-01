from django.contrib import admin

from .models import (
    Invoice,
    InvoiceItem,
    Payment,
    Receipt,
    ReceiptReprintLog,
    Refund,
    PaymentAuditLog,
)


class InvoiceItemInline(admin.TabularInline):
    model = InvoiceItem
    extra = 0
    readonly_fields = ["line_total"]


@admin.register(Invoice)
class InvoiceAdmin(admin.ModelAdmin):
    list_display = (
        "invoice_number",
        "patient",
        "invoice_type",
        "status",
        "total",
        "created_at",
    )

    list_filter = (
        "invoice_type",
        "status",
        "created_at",
    )

    search_fields = (
        "invoice_number",
        "patient__mrn",
        "patient__first_name",
        "patient__last_name",
    )

    readonly_fields = (
        "invoice_number",
        "created_at",
        "updated_at",
    )

    inlines = [InvoiceItemInline]


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "invoice",
        "amount",
        "method",
        "status",
        "received_by",
        "received_at",
    )

    list_filter = (
        "method",
        "status",
        "received_at",
    )

    search_fields = (
        "invoice__invoice_number",
        "invoice__patient__mrn",
        "transaction_reference",
    )

    readonly_fields = (
        "idempotency_key",
        "created_at",
        "received_at",
    )


@admin.register(Receipt)
class ReceiptAdmin(admin.ModelAdmin):
    list_display = (
        "receipt_number",
        "payment",
        "issued_by",
        "issued_at",
    )

    search_fields = (
        "receipt_number",
        "payment__invoice__invoice_number",
    )

    readonly_fields = (
        "receipt_number",
        "issued_at",
    )


@admin.register(ReceiptReprintLog)
class ReceiptReprintLogAdmin(admin.ModelAdmin):
    list_display = (
        "receipt",
        "printed_by",
        "reason",
        "printed_at",
    )

    readonly_fields = (
        "receipt",
        "printed_by",
        "reason",
        "printed_at",
    )


@admin.register(Refund)
class RefundAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "payment",
        "amount",
        "status",
        "requested_by",
        "requested_at",
    )

    list_filter = (
        "status",
        "requested_at",
    )

    readonly_fields = (
        "requested_at",
        "approved_at",
        "processed_at",
    )


@admin.register(PaymentAuditLog)
class PaymentAuditLogAdmin(admin.ModelAdmin):
    list_display = (
        "action",
        "invoice",
        "payment",
        "performed_by",
        "created_at",
    )

    list_filter = (
        "action",
        "created_at",
    )

    readonly_fields = (
        "invoice",
        "payment",
        "refund",
        "action",
        "performed_by",
        "description",
        "metadata",
        "created_at",
    )

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False