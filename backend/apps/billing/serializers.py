from decimal import Decimal

from rest_framework import serializers

from apps.patients.models import Patient
from apps.appointments.models import Appointment

from .models import (
    Invoice,
    InvoiceItem,
    Payment,
    Receipt,
    ReceiptReprintLog,
    Refund,
)


class InvoiceItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = InvoiceItem
        fields = [
            "id",
            "description",
            "quantity",
            "unit_price",
            "line_total",
        ]
        read_only_fields = ["id", "line_total"]

    def validate(self, attrs):
        quantity = attrs.get("quantity", 1)
        unit_price = attrs.get("unit_price", Decimal("0.00"))

        attrs["line_total"] = quantity * unit_price
        return attrs


class InvoiceCreateSerializer(serializers.Serializer):
    patient_id = serializers.UUIDField()
    appointment_id = serializers.UUIDField(required=False, allow_null=True)
    invoice_type = serializers.ChoiceField(choices=Invoice._meta.get_field("invoice_type").choices)
    discount = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        min_value=Decimal("0.00"),
        default=Decimal("0.00"),
    )
    notes = serializers.CharField(required=False, allow_blank=True)
    items = InvoiceItemSerializer(many=True, allow_empty=False)

    def validate(self, attrs):
        try:
            patient = Patient.objects.get(pk=attrs["patient_id"])
        except Patient.DoesNotExist:
            raise serializers.ValidationError({
                "patient_id": "Patient does not exist."
            })

        attrs["patient"] = patient

        appointment_id = attrs.get("appointment_id")
        if appointment_id:
            try:
                appointment = Appointment.objects.get(pk=appointment_id)
            except Appointment.DoesNotExist:
                raise serializers.ValidationError({
                    "appointment_id": "Appointment does not exist."
                })

            if appointment.patient_id != patient.pk:
                raise serializers.ValidationError({
                    "appointment_id": "Appointment does not belong to this patient."
                })

            attrs["appointment"] = appointment

        subtotal = sum(
            item["quantity"] * item["unit_price"]
            for item in attrs["items"]
        )

        if attrs["discount"] > subtotal:
            raise serializers.ValidationError({
                "discount": "Discount cannot exceed the subtotal."
            })

        return attrs


class InvoiceItemReadSerializer(serializers.ModelSerializer):
    class Meta:
        model = InvoiceItem
        fields = "__all__"


class InvoiceSerializer(serializers.ModelSerializer):
    items = InvoiceItemReadSerializer(many=True, read_only=True)
    patient_mrn = serializers.CharField(source="patient.mrn", read_only=True)
    patient_name = serializers.SerializerMethodField()
    paid_amount = serializers.SerializerMethodField()
    balance = serializers.SerializerMethodField()

    class Meta:
        model = Invoice
        fields = [
            "id",
            "invoice_number",
            "patient",
            "patient_mrn",
            "patient_name",
            "appointment",
            "invoice_type",
            "status",
            "subtotal",
            "discount",
            "total",
            "paid_amount",
            "balance",
            "notes",
            "items",
            "created_by",
            "created_at",
            "updated_at",
        ]
        read_only_fields = fields

    def get_patient_name(self, obj):
        return f"{obj.patient.first_name} {obj.patient.last_name}".strip()

    def get_paid_amount(self, obj):
        from django.db.models import Sum
        from .constants import PaymentStatus

        return obj.payments.filter(
            status=PaymentStatus.CONFIRMED
        ).aggregate(total=Sum("amount"))["total"] or Decimal("0.00")

    def get_balance(self, obj):
        from .selectors import get_invoice_balance
        return get_invoice_balance(obj)


class PaymentCollectionSerializer(serializers.Serializer):
    invoice_id = serializers.UUIDField()
    amount = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        min_value=Decimal("0.01"),
    )
    method = serializers.ChoiceField(choices=Payment._meta.get_field("method").choices)
    idempotency_key = serializers.CharField(max_length=100)
    transaction_reference = serializers.CharField(
        max_length=150,
        required=False,
        allow_blank=True,
    )


class PaymentSerializer(serializers.ModelSerializer):
    invoice_number = serializers.CharField(
        source="invoice.invoice_number",
        read_only=True,
    )
    patient_mrn = serializers.CharField(
        source="invoice.patient.mrn",
        read_only=True,
    )

    class Meta:
        model = Payment
        fields = [
            "id",
            "invoice",
            "invoice_number",
            "patient_mrn",
            "amount",
            "method",
            "status",
            "transaction_reference",
            "received_by",
            "received_at",
            "created_at",
        ]
        read_only_fields = fields


class ReceiptSerializer(serializers.ModelSerializer):
    payment = PaymentSerializer(read_only=True)

    class Meta:
        model = Receipt
        fields = [
            "id",
            "receipt_number",
            "payment",
            "issued_by",
            "issued_at",
        ]
        read_only_fields = fields


class ReceiptReprintSerializer(serializers.Serializer):
    reason = serializers.CharField(max_length=255)


class RefundRequestSerializer(serializers.Serializer):
    payment_id = serializers.UUIDField()
    amount = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        min_value=Decimal("0.01"),
    )
    reason = serializers.CharField()


class RefundSerializer(serializers.ModelSerializer):
    class Meta:
        model = Refund
        fields = [
            "id",
            "payment",
            "amount",
            "reason",
            "status",
            "requested_by",
            "approved_by",
            "processed_by",
            "requested_at",
            "approved_at",
            "processed_at",
        ]
        read_only_fields = fields


class PatientBillingSummarySerializer(serializers.Serializer):
    invoice_count = serializers.IntegerField()
    paid_total = serializers.DecimalField(max_digits=14, decimal_places=2)
    outstanding_balance = serializers.DecimalField(
        max_digits=14,
        decimal_places=2,
    )