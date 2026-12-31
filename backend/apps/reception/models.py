import uuid
from django.conf import settings
from django.db import models
from apps.appointments.models import Appointment
from .constants import QueueStatus

class PatientCheckIn(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    appointment = models.OneToOneField(Appointment, on_delete=models.PROTECT, related_name="check_in")
    checked_in_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="patient_checkins")
    checked_in_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Check-in: {self.appointment_id}"

class ConsultationToken(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    appointment = models.OneToOneField(Appointment, on_delete=models.PROTECT, related_name="consultation_token")
    token_date = models.DateField()
    serial_number = models.PositiveIntegerField()
    token_number = models.CharField(max_length=32, unique=True)
    issued_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="issued_consultation_tokens")
    issued_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ("token_date", "serial_number")
        constraints = [
            models.UniqueConstraint(fields=("token_date", "serial_number"), name="uniq_consult_token_date_serial"),
        ]

    def __str__(self):
        return self.token_number

class QueueEntry(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    token = models.OneToOneField(ConsultationToken, on_delete=models.PROTECT, related_name="queue_entry")
    status = models.CharField(max_length=24, choices=QueueStatus.choices, default=QueueStatus.WAITING)
    position = models.PositiveIntegerField()
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ("position", "id")
        indexes = [models.Index(fields=("status", "position"))]

class TokenReprintLog(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    token = models.ForeignKey(ConsultationToken, on_delete=models.PROTECT, related_name="reprint_logs")
    printed_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="token_reprints")
    reason = models.CharField(max_length=255, blank=True)
    printed_at = models.DateTimeField(auto_now_add=True)
