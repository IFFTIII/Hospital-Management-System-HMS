from django.contrib import admin
from .models import Appointment

@admin.register(Appointment)
class AppointmentAdmin(admin.ModelAdmin):
    list_display = ("id", "patient", "doctor", "department_name", "appointment_date", "appointment_time", "status", "payment_status")
    list_filter = ("status", "payment_status", "appointment_date", "department_name")
    search_fields = ("patient__mrn", "patient__first_name", "patient__last_name", "doctor__email")
    readonly_fields = ("id", "created_at", "updated_at")
