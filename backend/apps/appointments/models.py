import uuid
from django.conf import settings
from django.db import models
from .constants import AppointmentStatus, PaymentStatus

class Appointment(models.Model):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    patient = models.ForeignKey("patients.Patient", on_delete=models.PROTECT, related_name="appointments")
    doctor = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="doctor_appointments")
    department_name = models.CharField(max_length=150)
    appointment_date = models.DateField()
    appointment_time = models.TimeField()
    reason = models.TextField(blank=True)
    status = models.CharField(max_length=24, choices=AppointmentStatus.choices, default=AppointmentStatus.SCHEDULED)
    # Display/integration state only. The billing/payment domain must remain the source of truth.
    payment_status = models.CharField(max_length=16, choices=PaymentStatus.choices, default=PaymentStatus.PENDING)
    consultation_fee = models.DecimalField(max_digits=12, decimal_places=2, null=True, blank=True)
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="created_appointments")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ("appointment_date", "appointment_time", "created_at")
        indexes = [
            models.Index(fields=("appointment_date", "doctor", "status")),
            models.Index(fields=("patient", "appointment_date")),
            models.Index(fields=("payment_status",)),
        ]

    def __str__(self):
        return f"{self.patient.mrn} - {self.appointment_date} {self.appointment_time}"
