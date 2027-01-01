from datetime import date

from django.db.models import Q


def filter_invoices(queryset, params):
    status = params.get("status")
    invoice_type = params.get("invoice_type")
    patient_id = params.get("patient")
    search = params.get("search")
    date_from = params.get("date_from")
    date_to = params.get("date_to")

    if status:
        queryset = queryset.filter(status=status)

    if invoice_type:
        queryset = queryset.filter(invoice_type=invoice_type)

    if patient_id:
        queryset = queryset.filter(patient_id=patient_id)

    if search:
        queryset = queryset.filter(
            Q(invoice_number__icontains=search)
            | Q(patient__mrn__icontains=search)
            | Q(patient__first_name__icontains=search)
            | Q(patient__last_name__icontains=search)
        )

    if date_from:
        queryset = queryset.filter(created_at__date__gte=date_from)

    if date_to:
        queryset = queryset.filter(created_at__date__lte=date_to)

    return queryset


def filter_payments(queryset, params):
    status = params.get("status")
    method = params.get("method")
    invoice_id = params.get("invoice")

    if status:
        queryset = queryset.filter(status=status)

    if method:
        queryset = queryset.filter(method=method)

    if invoice_id:
        queryset = queryset.filter(invoice_id=invoice_id)

    return queryset


def filter_refunds(queryset, params):
    status = params.get("status")
    payment_id = params.get("payment")

    if status:
        queryset = queryset.filter(status=status)

    if payment_id:
        queryset = queryset.filter(payment_id=payment_id)

    return queryset