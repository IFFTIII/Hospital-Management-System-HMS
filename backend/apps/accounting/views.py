
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
    Account,
    AccountingPeriod,
    BankReconciliation,
    CashBankAccount,
    CashBankTransaction,
    JournalEntry,
)
from .permissions import AccountingPermission
from .serializers import (
    AccountSerializer,
    AccountingPeriodSerializer,
    BankReconciliationSerializer,
    CashBankAccountSerializer,
    CashBankTransactionSerializer,
    JournalEntrySerializer,
)
from .selectors import (
    dashboard_summary,
    ledger_lines,
    trial_balance,
)
from .services import (
    close_period,
    complete_reconciliation,
    post_journal,
    reverse_journal,
)


class AccountingDashboardView(APIView):
    permission_classes = [AccountingPermission]
    accounting_action = "dashboard"

    def get(self, request):
        return Response(dashboard_summary())


class AccountViewSet(viewsets.ModelViewSet):
    queryset = Account.objects.select_related("parent").all()
    serializer_class = AccountSerializer
    permission_classes = [AccountingPermission]


class AccountingPeriodViewSet(viewsets.ModelViewSet):
    queryset = AccountingPeriod.objects.all()
    serializer_class = AccountingPeriodSerializer
    permission_classes = [AccountingPermission]

    @action(detail=True, methods=["post"])
    def close(self, request, pk=None):
        period = close_period(pk, request.user)
        return Response(self.get_serializer(period).data)


class JournalEntryViewSet(viewsets.ModelViewSet):
    queryset = (
        JournalEntry.objects
        .select_related("period", "created_by", "posted_by")
        .prefetch_related("lines__account")
    )

    serializer_class = JournalEntrySerializer
    permission_classes = [AccountingPermission]

    http_method_names = [
        "get",
        "post",
        "put",
        "patch",
        "head",
        "options",
    ]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    @action(detail=True, methods=["post"])
    def post(self, request, pk=None):
        journal = post_journal(pk, request.user)

        return Response(
            self.get_serializer(journal).data
        )

    @action(detail=True, methods=["post"])
    def reverse(self, request, pk=None):
        journal = reverse_journal(
            pk,
            request.user,
            request.data.get("description"),
        )

        return Response(
            self.get_serializer(journal).data,
            status=status.HTTP_201_CREATED,
        )


class GeneralLedgerView(APIView):
    permission_classes = [AccountingPermission]
    accounting_action = "trial_balance"

    def get(self, request):
        return Response(
            ledger_lines(
                account_id=request.query_params.get("account"),
                start_date=request.query_params.get("start_date"),
                end_date=request.query_params.get("end_date"),
            )
        )


class CashBankAccountViewSet(viewsets.ModelViewSet):
    queryset = (
        CashBankAccount.objects
        .select_related("ledger_account")
        .all()
    )

    serializer_class = CashBankAccountSerializer
    permission_classes = [AccountingPermission]


class CashBankTransactionViewSet(viewsets.ModelViewSet):
    queryset = (
        CashBankTransaction.objects
        .select_related("cash_bank_account", "journal")
        .all()
    )

    serializer_class = CashBankTransactionSerializer
    permission_classes = [AccountingPermission]

    http_method_names = [
        "get",
        "post",
        "head",
        "options",
    ]


class BankReconciliationViewSet(viewsets.ModelViewSet):
    queryset = (
        BankReconciliation.objects
        .select_related("cash_bank_account", "completed_by")
        .all()
    )

    serializer_class = BankReconciliationSerializer
    permission_classes = [AccountingPermission]

    http_method_names = [
        "get",
        "post",
        "head",
        "options",
    ]

    @action(detail=True, methods=["post"])
    def complete(self, request, pk=None):
        reconciliation = complete_reconciliation(
            pk,
            request.user,
        )

        return Response(
            self.get_serializer(reconciliation).data
        )


class FinancialReportsView(APIView):
    permission_classes = [AccountingPermission]
    accounting_action = "trial_balance"

    def get(self, request, report_type):
        rows = trial_balance(
            as_of=request.query_params.get("as_of")
        )

        if report_type == "trial-balance":
            return Response(rows)

        if report_type == "balance-sheet":
            return Response([
                row
                for row in rows
                if row["account_type"] in (
                    "asset",
                    "liability",
                    "equity",
                )
            ])

        if report_type == "income-statement":
            return Response([
                row
                for row in rows
                if row["account_type"] in (
                    "revenue",
                    "expense",
                )
            ])

        if report_type == "cash-flow":
            return Response({
                "detail": (
                    "Cash-flow statement requires cash-flow "
                    "classification rules for your chart of accounts."
                ),
                "rows": [],
            })

        return Response(
            {"detail": "Unknown report."},
            status=status.HTTP_404_NOT_FOUND,
        )
