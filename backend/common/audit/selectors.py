
from .models import AuditLog


def get_audit_logs():
    return (
        AuditLog.objects
        .select_related("actor")
        .order_by("-created_at")
    )


def get_audit_log_by_id(log_id):
    return (
        AuditLog.objects
        .select_related("actor")
        .filter(pk=log_id)
        .first()
    )


def filter_audit_logs(
    *,
    actor_id=None,
    action=None,
    object_type=None,
    object_id=None,
    start_date=None,
    end_date=None,
):
    queryset = get_audit_logs()

    if actor_id:
        queryset = queryset.filter(actor_id=actor_id)

    if action:
        queryset = queryset.filter(action=action)

    if object_type:
        queryset = queryset.filter(
            object_type__iexact=object_type
        )

    if object_id:
        queryset = queryset.filter(
            object_id=str(object_id)
        )

    if start_date:
        queryset = queryset.filter(
            created_at__gte=start_date
        )

    if end_date:
        queryset = queryset.filter(
            created_at__lte=end_date
        )

    return queryset
