from rest_framework.filters import BaseFilterBackend

class ReceptionSearchFilter(BaseFilterBackend):
    def filter_queryset(self, request, queryset, view):
        search = request.query_params.get("search", "").strip()
        if not search:
            return queryset
        from django.db.models import Q
        if hasattr(queryset.model, "patient"):
            return queryset.filter(
                Q(patient__mrn__icontains=search)
                | Q(patient__first_name__icontains=search)
                | Q(patient__last_name__icontains=search)
            )
        return queryset
