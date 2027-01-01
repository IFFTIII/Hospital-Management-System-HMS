from rest_framework.exceptions import APIException


class AccountingError(APIException):
    status_code = 400
    default_detail = "The accounting operation could not be completed."
    default_code = "accounting_error"


class UnbalancedJournalError(AccountingError):
    default_detail = "Journal debits must equal journal credits."
    default_code = "unbalanced_journal"


class ClosedPeriodError(AccountingError):
    default_detail = "Entries cannot be posted to a closed accounting period."
    default_code = "closed_period"


class ImmutableJournalError(AccountingError):
    default_detail = "Posted journal entries cannot be edited or deleted."
    default_code = "immutable_journal"


class InsufficientAccountError(AccountingError):
    default_detail = "The account does not have sufficient available balance."
    default_code = "insufficient_account_balance"
