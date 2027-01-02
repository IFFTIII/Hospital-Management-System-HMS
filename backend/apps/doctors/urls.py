
from django.urls import path

from .views import (
    DoctorDashboardView,
    DoctorMyProfileView,
    DoctorProfileUpdateView,
    AdminDoctorListCreateView,
    AdminDoctorDetailView,
    AdminDoctorStatusView,
)

app_name = "doctors"

urlpatterns = [
    # Doctor portal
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

    # Admin doctor management
    path(
        "admin/",
        AdminDoctorListCreateView.as_view(),
        name="admin-list-create",
    ),
    path(
        "admin/<uuid:id>/",
        AdminDoctorDetailView.as_view(),
        name="admin-detail",
    ),
    path(
        "admin/<uuid:doctor_id>/status/",
        AdminDoctorStatusView.as_view(),
        name="admin-status",
    ),
]
