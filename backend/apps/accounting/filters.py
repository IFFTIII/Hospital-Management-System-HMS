from datetime import date


def apply_date_filters(queryset, params, field="entry_date"):
    start = params.get("start_date")
    end = params.get("end_date")
    if start:
        queryset = queryset.filter(**{f"{field}__gte": date.fromisoformat(start)})
    if end:
        queryset = queryset.filter(**{f"{field}__lte": date.fromisoformat(end)})
    return queryset


def apply_account_filter(queryset, params):
    account_id = params.get("account")
    return queryset.filter(lines__account_id=account_id) if account_id else queryset
