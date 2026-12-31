from django.db.models import Q
from apps.appointments.models import Appointment
from .models import ConsultationToken, QueueEntry

def find_checkin_appointments(search=""):
    qs = Appointment.objects.select_related("patient", "doctor").filter(payment_status="paid")
    if search:
        qs = qs.filter(
            Q(patient__mrn__icontains=search)
            | Q(patient__first_name__icontains=search)
            | Q(patient__last_name__icontains=search)
            | Q(patient__phone__icontains=search)
        )
    return qs.order_by("appointment_date", "appointment_time")

def queue_queryset():
    return QueueEntry.objects.select_related(
        "token__appointment__patient", "token__appointment__doctor"
    ).all()

def token_queryset():
    return ConsultationToken.objects.select_related("appointment__patient", "appointment__doctor").all()
