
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

    # API v1 Health Check
    path(
        "api/v1/health/",
        health_check,
        name="health-check",
    ),

    # Authentication
    path(
        "api/v1/auth/",
        include("apps.accounts.urls"),
    ),
    # Administration
    path(
        "api/v1/administration/",
        include("apps.administration.urls"),
    ),
    # Organization Management
    path(
        "api/v1/organization/",
        include("apps.organization.urls"),
    ),

    # Patient Management
    path(
        "api/v1/patients/",
        include("apps.patients.urls"),
    ),

    # Appointment Management
    path(
        "api/v1/appointments/",
        include("apps.appointments.urls"),
    ),

    # Reception Management
    path(
        "api/v1/reception/",
        include("apps.reception.urls"),
    ),

    # Billing and Payments
    path(
        "api/v1/billing/",
        include("apps.billing.urls"),
    ),
    # Accounting and Financial Management
    path("api/v1/accounting/",
          include("apps.accounting.urls")
        ),
    # Doctor Management
    path(
    "api/v1/doctors/",
    include("apps.doctors.urls"),
        ),

    # OpenAPI Schema
    path(
        "api/v1/schema/",
        SpectacularAPIView.as_view(),
        name="schema",
    ),

    # Swagger Documentation
    path(
        "api/v1/docs/",
        SpectacularSwaggerView.as_view(url_name="schema"),
        name="swagger-ui",
    ),
]
