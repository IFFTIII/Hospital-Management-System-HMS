from django.db import connection
from drf_spectacular.utils import extend_schema, inline_serializer
from rest_framework import serializers, status
from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes,
)
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

HealthResponseSerializer = inline_serializer(
    name="HealthResponse",
    fields={
        "status": serializers.ChoiceField(
            choices=["healthy", "unhealthy"],
        ),
        "service": serializers.CharField(),
        "database": serializers.ChoiceField(
            choices=["connected", "unavailable"],
        ),
    },
)


@extend_schema(
    tags=["System"],
    summary="API health check",
    description="Checks API availability and PostgreSQL connectivity.",
    responses={
        200: HealthResponseSerializer,
        503: HealthResponseSerializer,
    },
)
@api_view(["GET"])
@authentication_classes([])
@permission_classes([AllowAny])
def health_check(request):
    try:
        connection.ensure_connection()
        database_status = "connected"
    except Exception:
        database_status = "unavailable"

    is_healthy = database_status == "connected"

    return Response(
        {
            "status": "healthy" if is_healthy else "unhealthy",
            "service": "Hospital Management System API",
            "database": database_status,
        },
        status=(status.HTTP_200_OK if is_healthy else status.HTTP_503_SERVICE_UNAVAILABLE),
    )
