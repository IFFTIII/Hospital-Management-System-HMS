from django.contrib import admin

from .models import Patient, PatientMRNCounter


@admin.register(Patient)
class PatientAdmin(admin.ModelAdmin):
    list_display = (
        "mrn",
        "first_name",
        "last_name",
        "date_of_birth",
        "phone",
        "created_at",
        "is_active",
    )
    search_fields = ("mrn", "first_name", "last_name", "phone", "email")
    list_filter = ("gender", "blood_group", "is_active", "created_at")
    readonly_fields = ("id", "mrn", "created_at", "updated_at")
    ordering = ("-created_at",)


@admin.register(PatientMRNCounter)
class PatientMRNCounterAdmin(admin.ModelAdmin):
    list_display = ("year", "last_number")
    readonly_fields = ("year", "last_number")
