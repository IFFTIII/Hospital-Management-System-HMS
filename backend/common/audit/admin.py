
from django.contrib import admin

from .models import AuditLog


@admin.register(AuditLog)
class AuditLogAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "actor",
        "action",
        "object_type",
        "object_id",
        "ip_address",
        "created_at",
    )

    list_filter = (
        "action",
        "object_type",
        "created_at",
    )

    search_fields = (
        "actor__email",
        "description",
        "object_type",
        "object_id",
        "request_id",
    )

    readonly_fields = (
        "id",
        "actor",
        "action",
        "object_type",
        "object_id",
        "description",
        "ip_address",
        "user_agent",
        "request_id",
        "metadata",
        "created_at",
    )

    ordering = ("-created_at",)

    date_hierarchy = "created_at"

    list_per_page = 50

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False
