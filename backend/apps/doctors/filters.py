from django_filters import rest_framework as filters

from .models import DoctorProfile


class DoctorProfileFilter(filters.FilterSet):
    specialty = filters.CharFilter(
        field_name="specialty",
        lookup_expr="icontains",
    )

    department = filters.CharFilter(
        field_name="department_name",
        lookup_expr="icontains",
    )

    doctor_code = filters.CharFilter(
        field_name="doctor_code",
        lookup_expr="iexact",
    )

    class Meta:
        model = DoctorProfile
        fields = [
            "specialty",
            "department",
            "doctor_code",
            "is_active",
        ]