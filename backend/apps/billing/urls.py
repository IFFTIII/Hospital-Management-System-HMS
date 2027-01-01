
from django.urls import include, path
from rest_framework.routers import SimpleRouter

from .views import (
    BillingDashboardView,
    InvoiceViewSet,
    PaymentViewSet,
    ReceiptViewSet,
    RefundViewSet,
    PatientBillingViewSet,
)

router = SimpleRouter()

router.register(
    r"invoices",
    InvoiceViewSet,
    basename="billing-invoice",
)

router.register(
    r"payments",
    PaymentViewSet,
    basename="billing-payment",
)

router.register(
    r"receipts",
    ReceiptViewSet,
    basename="billing-receipt",
)

router.register(
    r"refunds",
    RefundViewSet,
    basename="billing-refund",
)

router.register(
    r"patients",
    PatientBillingViewSet,
    basename="billing-patient",
)

urlpatterns = [
    path(
        "dashboard/",
        BillingDashboardView.as_view(),
        name="billing-dashboard",
    ),
    path("", include(router.urls)),
]
