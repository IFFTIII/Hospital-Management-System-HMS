from django.db import transaction
from django.db.models import Max
from django.utils import timezone
from rest_framework.exceptions import ValidationError
from apps.appointments.constants import AppointmentStatus
from apps.appointments.models import Appointment
from .constants import QueueStatus
from .models import ConsultationToken, PatientCheckIn, QueueEntry, TokenReprintLog

@transaction.atomic
def issue_consultation_token(*, appointment_id, issued_by):
    appointment = Appointment.objects.select_for_update().select_related("patient").get(pk=appointment_id)
    if appointment.payment_status != "paid":
        raise ValidationError("Consultation payment must be confirmed before issuing a token.")
    existing = ConsultationToken.objects.filter(appointment=appointment).first()
    if existing:
        return existing
    today = appointment.appointment_date
    last_serial = ConsultationToken.objects.select_for_update().filter(token_date=today).aggregate(
        value=Max("serial_number")
    )["value"] or 0
    serial = last_serial + 1
    token = ConsultationToken.objects.create(
        appointment=appointment, token_date=today, serial_number=serial,
        token_number=f"{serial:03d}", issued_by=issued_by,
    )
    return token

@transaction.atomic
def check_in_patient(*, appointment_id, checked_in_by):
    appointment = Appointment.objects.select_for_update().get(pk=appointment_id)
    if appointment.payment_status != "paid":
        raise ValidationError("Payment must be confirmed before patient check-in.")
    token = ConsultationToken.objects.filter(appointment=appointment).first()
    if token is None:
        raise ValidationError("A consultation token must be issued before check-in.")
    checkin, created = PatientCheckIn.objects.get_or_create(
        appointment=appointment, defaults={"checked_in_by": checked_in_by}
    )
    if created:
        appointment.status = AppointmentStatus.CHECKED_IN
        appointment.save(update_fields=("status", "updated_at"))
        last_position = QueueEntry.objects.select_for_update().filter(
            token__token_date=token.token_date
        ).aggregate(value=Max("position"))["value"] or 0
        QueueEntry.objects.get_or_create(token=token, defaults={"position": last_position + 1})
    return checkin

@transaction.atomic
def record_token_reprint(*, token_id, printed_by, reason=""):
    token = ConsultationToken.objects.select_for_update().select_related("appointment").get(pk=token_id)
    if token.appointment.payment_status != "paid":
        raise ValidationError("Only paid consultation tokens can be reprinted.")
    return TokenReprintLog.objects.create(token=token, printed_by=printed_by, reason=reason)
