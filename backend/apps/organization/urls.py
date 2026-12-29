from django.urls import path

from .views import (
    DepartmentDetailView,
    DepartmentListCreateView,
    DepartmentMembershipDetailView,
    DepartmentMembershipListCreateView,
)

app_name = "organization"

urlpatterns = [
    path(
        "departments/",
        DepartmentListCreateView.as_view(),
        name="department-list",
    ),
    path(
        "departments/<int:department_id>/",
        DepartmentDetailView.as_view(),
        name="department-detail",
    ),
    path(
        "memberships/",
        DepartmentMembershipListCreateView.as_view(),
        name="membership-list",
    ),
    path(
        "memberships/<int:membership_id>/deactivate/",
        DepartmentMembershipDetailView.as_view(),
        name="membership-deactivate",
    ),
]
