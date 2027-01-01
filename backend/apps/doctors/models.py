import uuid

from django.conf import settings
from django.db import models


class DoctorProfile(models.Model):
    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="doctor_profile",
    )

    doctor_code = models.CharField(
        max_length=30,
        unique=True,
    )

    specialty = models.CharField(
        max_length=150,
        blank=True,
    )

    qualification = models.CharField(
        max_length=255,
        blank=True,
    )

    license_number = models.CharField(
        max_length=100,
        unique=True,
        null=True,
        blank=True,
    )

    department_name = models.CharField(
        max_length=150,
        blank=True,
    )

    phone = models.CharField(
        max_length=30,
        blank=True,
    )

    bio = models.TextField(blank=True)

    is_active = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "doctors_profile"
        ordering = ["doctor_code"]
        verbose_name = "Doctor Profile"
        verbose_name_plural = "Doctor Profiles"

    def __str__(self):
        return f"{self.doctor_code} - {self.user}"