from rest_framework.permissions import BasePermission, SAFE_METHODS


class AccountingPermission(BasePermission):
    action_permissions = {
        "list": "accounting.view_account",
        "retrieve": "accounting.view_account",
        "create": "accounting.add_account",
        "update": "accounting.change_account",
        "partial_update": "accounting.change_account",
        "destroy": "accounting.delete_account",
        "post": "accounting.change_journalentry",
        "reverse": "accounting.add_journalentry",
        "close": "accounting.change_accountingperiod",
        "complete": "accounting.change_bankreconciliation",
        "dashboard": "accounting.view_account",
        "trial_balance": "accounting.view_journalentry",
        "balance_sheet": "accounting.view_journalentry",
        "income_statement": "accounting.view_journalentry",
        "cash_flow": "accounting.view_journalentry",
    }

    def has_permission(self, request, view):
        user = request.user
        if not user or not user.is_authenticated:
            return False
        if user.is_superuser:
            return True
        action = getattr(view, "action", None) or getattr(view, "accounting_action", None)
        permission = self.action_permissions.get(action)
        if permission is None:
            return request.method in SAFE_METHODS and user.has_perm("accounting.view_account")
        return user.has_perm(permission)
