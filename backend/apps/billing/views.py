
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView

from .filters import filter_invoices, filter_payments, filter_refunds
from .models import Invoice, Payment, Receipt, Refund
from .permissions import BillingPermission
from .serializers import (
    InvoiceCreateSerializer,
    InvoiceSerializer,
    PaymentCollectionSerializer,
    PaymentSerializer,
    ReceiptSerializer,
    ReceiptReprintSerializer,
    RefundRequestSerializer,
    RefundSerializer,
)
from .selectors import (
    invoice_queryset,
    payment_queryset,
    receipt_queryset,
    refund_queryset,
    get_patient_billing_summary,
    get_billing_dashboard_summary,
)
from .services import (
    create_invoice,
    collect_payment,
    request_refund as create_refund_request,
    approve_refund,
    reject_refund,
    process_refund,
    record_receipt_reprint,
)


class BillingDashboardView(APIView):
    permission_classes = [BillingPermission]
    billing_action = "dashboard"

    def get(self, request):
        summary = get_billing_dashboard_summary()
        return Response(summary)


class InvoiceViewSet(viewsets.GenericViewSet):
    permission_classes = [BillingPermission]
    queryset = Invoice.objects.all()

    def get_queryset(self):
        return invoice_queryset()

    def list(self, request):
        queryset = filter_invoices(
            self.get_queryset(),
            request.query_params,
        )
        serializer = InvoiceSerializer(queryset, many=True)
        return Response(serializer.data)

    def retrieve(self, request, pk=None):
        invoice = self.get_object()
        return Response(InvoiceSerializer(invoice).data)

    def create(self, request):
        serializer = InvoiceCreateSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        invoice = create_invoice(
            validated_data=dict(serializer.validated_data),
            user=request.user,
        )

        return Response(
            InvoiceSerializer(invoice).data,
            status=status.HTTP_201_CREATED,
        )


class PaymentViewSet(viewsets.GenericViewSet):
    permission_classes = [BillingPermission]
    queryset = Payment.objects.all()
    billing_resource = "payment"

    def get_queryset(self):
        return payment_queryset()

    def list(self, request):
        queryset = filter_payments(
            self.get_queryset(),
            request.query_params,
        )
        return Response(
            PaymentSerializer(queryset, many=True).data
        )

    def retrieve(self, request, pk=None):
        payment = self.get_object()
        return Response(PaymentSerializer(payment).data)

    @action(detail=False, methods=["post"], url_path="collect")
    def collect(self, request):
        serializer = PaymentCollectionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        payment, receipt, created = collect_payment(
            invoice_id=serializer.validated_data["invoice_id"],
            amount=serializer.validated_data["amount"],
            method=serializer.validated_data["method"],
            idempotency_key=serializer.validated_data["idempotency_key"],
            transaction_reference=serializer.validated_data.get(
                "transaction_reference",
                "",
            ),
            user=request.user,
        )

        return Response(
            {
                "payment": PaymentSerializer(payment).data,
                "receipt": ReceiptSerializer(receipt).data,
                "created": created,
            },
            status=(
                status.HTTP_201_CREATED
                if created
                else status.HTTP_200_OK
            ),
        )


class ReceiptViewSet(viewsets.GenericViewSet):
    permission_classes = [BillingPermission]
    queryset = Receipt.objects.all()
    billing_resource = "receipt"

    def get_queryset(self):
        return receipt_queryset()

    def retrieve(self, request, pk=None):
        receipt = self.get_object()
        return Response(ReceiptSerializer(receipt).data)

    @action(detail=True, methods=["post"], url_path="reprint")
    def reprint(self, request, pk=None):
        receipt = self.get_object()

        serializer = ReceiptReprintSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        log = record_receipt_reprint(
            receipt_id=receipt.pk,
            reason=serializer.validated_data["reason"],
            user=request.user,
        )

        return Response(
            {
                "message": "Receipt reprint recorded.",
                "reprint_id": str(log.pk),
                "receipt": ReceiptSerializer(receipt).data,
            },
            status=status.HTTP_201_CREATED,
        )


class RefundViewSet(viewsets.GenericViewSet):
    permission_classes = [BillingPermission]
    queryset = Refund.objects.all()
    billing_resource = "refund"

    def get_queryset(self):
        return refund_queryset()

    def list(self, request):
        queryset = filter_refunds(
            self.get_queryset(),
            request.query_params,
        )
        return Response(
            RefundSerializer(queryset, many=True).data
        )

    def create(self, request):
        serializer = RefundRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        refund = create_refund_request(
            payment_id=serializer.validated_data["payment_id"],
            amount=serializer.validated_data["amount"],
            reason=serializer.validated_data["reason"],
            user=request.user,
        )

        return Response(
            RefundSerializer(refund).data,
            status=status.HTTP_201_CREATED,
        )

    @action(detail=True, methods=["post"], url_path="approve")
    def approve(self, request, pk=None):
        refund = approve_refund(
            refund_id=pk,
            user=request.user,
        )
        return Response(RefundSerializer(refund).data)

    @action(detail=True, methods=["post"], url_path="reject")
    def reject(self, request, pk=None):
        reason = request.data.get("reason", "")

        refund = reject_refund(
            refund_id=pk,
            user=request.user,
            reason=reason,
        )
        return Response(RefundSerializer(refund).data)

    @action(detail=True, methods=["post"], url_path="process")
    def process(self, request, pk=None):
        refund = process_refund(
            refund_id=pk,
            user=request.user,
        )
        return Response(RefundSerializer(refund).data)


class PatientBillingViewSet(viewsets.GenericViewSet):
    permission_classes = [BillingPermission]

    @action(
        detail=True,
        methods=["get"],
        url_path="summary",
    )
    def patient_summary(self, request, pk=None):
        summary = get_patient_billing_summary(pk)
        return Response(summary)
