
from rest_framework.permissions import BasePermission


class BillingPermission(BasePermission):
    """
    Uses Django model permissions rather than assuming
    a particular custom role structure.
    """

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        if user.is_superuser:
            return True

        action = getattr(
            view,
            "billing_action",
            getattr(view, "action", None),
        )

        permission_map = {
            "dashboard": "billing.view_invoice",

            "list": "billing.view_invoice",
            "retrieve": "billing.view_invoice",
            "create": "billing.add_invoice",

            "collect": "billing.add_payment",

            "reprint": "billing.add_receiptreprintlog",

            "approve": "billing.change_refund",
            "reject": "billing.change_refund",
            "process": "billing.change_refund",

            "patient_summary": "billing.view_invoice",
        }

        # Payment, receipt and refund list/retrieve actions
        # use their respective view permissions.
        if action == "list" and getattr(view, "billing_resource", "") == "payment":
            permission = "billing.view_payment"
        elif action == "retrieve" and getattr(view, "billing_resource", "") == "payment":
            permission = "billing.view_payment"
        elif action == "retrieve" and getattr(view, "billing_resource", "") == "receipt":
            permission = "billing.view_receipt"
        elif action == "list" and getattr(view, "billing_resource", "") == "refund":
            permission = "billing.view_refund"
        else:
            permission = permission_map.get(action)

        if not permission:
            return False

        return user.has_perm(permission)
