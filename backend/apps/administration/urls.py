from django.urls import path

from .views import (
    PermissionListView,
    RoleDetailView,
    RoleListCreateView,
    UserDeactivateView,
    UserDetailView,
    UserListCreateView,
    UserReactivateView,
)

app_name = "administration"

urlpatterns = [
    # Users
    path(
        "users/",
        UserListCreateView.as_view(),
        name="user-list",
    ),
    path(
        "users/<str:user_id>/",
        UserDetailView.as_view(),
        name="user-detail",
    ),
    path(
        "users/<str:user_id>/deactivate/",
        UserDeactivateView.as_view(),
        name="user-deactivate",
    ),
    path(
        "users/<str:user_id>/reactivate/",
        UserReactivateView.as_view(),
        name="user-reactivate",
    ),

    # Roles
    path(
        "roles/",
        RoleListCreateView.as_view(),
        name="role-list",
    ),
    path(
        "roles/<int:role_id>/",
        RoleDetailView.as_view(),
        name="role-detail",
    ),

    # Permissions
    path(
        "permissions/",
        PermissionListView.as_view(),
        name="permission-list",
    ),
]