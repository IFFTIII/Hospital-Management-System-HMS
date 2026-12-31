from django.db import transaction
from rest_framework.exceptions import ValidationError
from .constants import AppointmentStatus
from .models import Appointment

@transaction.atomic
def create_appointment(*, validated_data):
    return Appointment.objects.create(**validated_data)

@transaction.atomic
def change_appointment_status(*, appointment_id, status):
    allowed = {choice for choice, _label in AppointmentStatus.choices}
    if status not in allowed:
        raise ValidationError({"status": "Invalid appointment status."})
    appointment = Appointment.objects.select_for_update().get(pk=appointment_id)
    if appointment.status in {AppointmentStatus.CANCELLED, AppointmentStatus.COMPLETED}:
        raise ValidationError("A completed or cancelled appointment cannot be changed.")
    appointment.status = status
    appointment.save(update_fields=("status", "updated_at"))
    return appointment
