from rest_framework.exceptions import APIException


class BillingError(APIException):
    status_code = 400
    default_detail = "A billing operation could not be completed."
    default_code = "billing_error"


class InvoiceNotFound(BillingError):
    default_detail = "Invoice not found."
    default_code = "invoice_not_found"


class PaymentError(BillingError):
    default_detail = "Payment could not be processed."
    default_code = "payment_error"


class RefundError(BillingError):
    default_detail = "Refund could not be processed."
    default_code = "refund_error"


class InvoiceAlreadyPaid(BillingError):
    default_detail = "This invoice is already fully paid."
    default_code = "invoice_already_paid"