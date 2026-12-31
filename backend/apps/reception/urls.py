from django.urls import path
from .views import (
    CheckInSearchView, ConsultationTokenDetailView, ConsultationTokenListView,
    ConsultationTokenReprintView, PatientCheckInView, ReceptionSummaryView,
    WaitingQueueView,
)

urlpatterns = [
    path("summary/", ReceptionSummaryView.as_view(), name="reception-summary"),
    path("check-in/", CheckInSearchView.as_view(), name="reception-checkin-search"),
    path("check-in/<uuid:appointment_id>/", PatientCheckInView.as_view(), name="reception-checkin"),
    path("queue/", WaitingQueueView.as_view(), name="reception-queue"),
    path("tokens/", ConsultationTokenListView.as_view(), name="consultation-token-list"),
    path("tokens/<uuid:token_id>/", ConsultationTokenDetailView.as_view(), name="consultation-token-detail"),
    path("tokens/<uuid:token_id>/reprint/", ConsultationTokenReprintView.as_view(), name="consultation-token-reprint"),
]
