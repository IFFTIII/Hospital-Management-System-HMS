from rest_framework.filters import BaseFilterBackend

class AppointmentQueryFilter(BaseFilterBackend):
    def filter_queryset(self, request, queryset, view):
        search = request.query_params.get("search")
        status = request.query_params.get("status")
        date = request.query_params.get("date")
        from django.db.models import Q
        if search:
            queryset = queryset.filter(
                Q(patient__mrn__icontains=search)
                | Q(patient__first_name__icontains=search)
                | Q(patient__last_name__icontains=search)
                | Q(patient__phone__icontains=search)
            )
        if status:
            queryset = queryset.filter(status=status)
        if date:
            queryset = queryset.filter(appointment_date=date)
        return queryset
