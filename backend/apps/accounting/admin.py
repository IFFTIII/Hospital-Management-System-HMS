from django.contrib import admin

from .models import (
    Account, AccountingAuditLog, AccountingPeriod, BankReconciliation,
    CashBankAccount, CashBankTransaction, JournalEntry, JournalLine,
)


class JournalLineInline(admin.TabularInline):
    model = JournalLine
    extra = 0


@admin.register(Account)
class AccountAdmin(admin.ModelAdmin):
    list_display = ("code", "name", "account_type", "normal_balance", "is_active")
    list_filter = ("account_type", "normal_balance", "is_active")
    search_fields = ("code", "name")


@admin.register(JournalEntry)
class JournalEntryAdmin(admin.ModelAdmin):
    list_display = ("entry_number", "entry_date", "description", "status", "period")
    list_filter = ("status", "period")
    search_fields = ("entry_number", "description", "reference")
    readonly_fields = ("entry_number", "posted_at", "posted_by")
    inlines = (JournalLineInline,)


@admin.register(AccountingPeriod)
class AccountingPeriodAdmin(admin.ModelAdmin):
    list_display = ("name", "start_date", "end_date", "status")
    list_filter = ("status",)


admin.site.register(CashBankAccount)
admin.site.register(CashBankTransaction)
admin.site.register(BankReconciliation)
admin.site.register(AccountingAuditLog)
