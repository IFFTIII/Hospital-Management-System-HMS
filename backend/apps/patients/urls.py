
from django.urls import path

from .views import (
    PatientByMRNView,
    PatientDetailView,
    PatientListView,
    PatientRegistrationView,
)

app_name = "patients"

urlpatterns = [
    path(
        "",
        PatientRegistrationView.as_view(),
        name="patient-register",
    ),
    path(
        "search/",
        PatientListView.as_view(),
        name="patient-list",
    ),
    path(
        "mrn/<str:mrn>/",
        PatientByMRNView.as_view(),
        name="patient-by-mrn",
    ),
    path(
        "<uuid:pk>/",
        PatientDetailView.as_view(),
        name="patient-detail",
    ),
]
