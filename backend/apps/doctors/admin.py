from django.contrib import admin

from .models import DoctorProfile


@admin.register(DoctorProfile)
class DoctorProfileAdmin(admin.ModelAdmin):
    list_display = (
        "doctor_code",
        "user",
        "specialty",
        "department_name",
        "is_active",
    )

    list_filter = (
        "is_active",
        "specialty",
        "department_name",
    )

    search_fields = (
        "doctor_code",
        "user__email",
        "license_number",
        "specialty",
    )

    readonly_fields = (
        "id",
        "created_at",
        "updated_at",
    )

    ordering = ("doctor_code",)