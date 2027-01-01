from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    AccountViewSet, AccountingDashboardView, AccountingPeriodViewSet,
    BankReconciliationViewSet, CashBankAccountViewSet, CashBankTransactionViewSet,
    FinancialReportsView, GeneralLedgerView, JournalEntryViewSet,
)

router = DefaultRouter()
router.register("accounts", AccountViewSet, basename="accounting-account")
router.register("journals", JournalEntryViewSet, basename="accounting-journal")
router.register("periods", AccountingPeriodViewSet, basename="accounting-period")
router.register("cash-bank/accounts", CashBankAccountViewSet, basename="cash-bank-account")
router.register("cash-bank/transactions", CashBankTransactionViewSet, basename="cash-bank-transaction")
router.register("reconciliations", BankReconciliationViewSet, basename="bank-reconciliation")

urlpatterns = [
    path("dashboard/", AccountingDashboardView.as_view(), name="accounting-dashboard"),
    path("ledger/", GeneralLedgerView.as_view(), name="accounting-ledger"),
    path("reports/<str:report_type>/", FinancialReportsView.as_view(), name="accounting-report"),
    path("", include(router.urls)),
]
