from django.contrib import admin
from django.urls import include, path
from drf_spectacular.views import (
    SpectacularAPIView,
    SpectacularSwaggerView,
)

from config.health import health_check

urlpatterns = [
    # Django Administration
    path("admin/", admin.site.urls),
    # API v1
    path("api/v1/health/", health_check, name="health-check"),
    # Authentication
    path(
        "api/v1/auth/",
        include("apps.accounts.urls"),
    ),
    # OpenAPI schema
    path(
        "api/v1/schema/",
        SpectacularAPIView.as_view(),
        name="schema",
    ),
    # Swagger documentation
    path(
        "api/v1/docs/",
        SpectacularSwaggerView.as_view(url_name="schema"),
        name="swagger-ui",
    ),
    path(
    "api/v1/organization/",
    include("apps.organization.urls"),
),
]
