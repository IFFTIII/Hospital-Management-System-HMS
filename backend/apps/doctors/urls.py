from django.urls import path

from .views import (
    DoctorDashboardView,
    DoctorMyProfileView,
    DoctorProfileUpdateView,
)

app_name = "doctors"

urlpatterns = [
    path(
        "dashboard/",
        DoctorDashboardView.as_view(),
        name="dashboard",
    ),
    path(
        "profile/",
        DoctorMyProfileView.as_view(),
        name="my-profile",
    ),
    path(
        "profile/update/",
        DoctorProfileUpdateView.as_view(),
        name="profile-update",
    ),
]