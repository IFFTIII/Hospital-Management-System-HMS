from django.db.models import Q
from .models import Appointment

def appointment_queryset(user, params=None):
    qs = Appointment.objects.select_related("patient", "doctor").all()
    # Organization/department scoping should be applied here once the project's
    # membership model and tenant policy are wired into this app.
    params = params or {}
    search = params.get("search")
    if search:
        qs = qs.filter(
            Q(patient__mrn__icontains=search)
            | Q(patient__first_name__icontains=search)
            | Q(patient__last_name__icontains=search)
            | Q(patient__phone__icontains=search)
        )
    status = params.get("status")
    if status:
        qs = qs.filter(status=status)
    date = params.get("date")
    if date:
        qs = qs.filter(appointment_date=date)
    return qs
