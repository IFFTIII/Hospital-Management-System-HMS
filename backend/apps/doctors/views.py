from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView

from .constants import (
    DOCTOR_DASHBOARD_EMPTY_SUMMARY,
    DOCTOR_DASHBOARD_INTEGRATION_STATUS,
)
from .permissions import IsDoctor, IsActiveDoctorProfile
from .selectors import get_doctor_profile
from .serializers import (
    DoctorProfileSerializer,
    DoctorProfileUpdateSerializer,
)
from .services import update_doctor_profile


class DoctorDashboardView(APIView):
    permission_classes = [
        permissions.IsAuthenticated,
        IsDoctor,
        IsActiveDoctorProfile,
    ]

    def get(self, request):
        profile = get_doctor_profile(request.user)

        if not profile:
            return Response(
                {"detail": "Doctor profile not found."},
                status=404,
            )

        return Response({
            "profile": DoctorProfileSerializer(profile).data,
            "summary": DOCTOR_DASHBOARD_EMPTY_SUMMARY,
            "appointments": [],
            "queue": [],
            "schedule": [],
            "recent_patients": [],
            "integration_status": (
                DOCTOR_DASHBOARD_INTEGRATION_STATUS
            ),
        })


class DoctorMyProfileView(generics.RetrieveAPIView):
    serializer_class = DoctorProfileSerializer

    permission_classes = [
        permissions.IsAuthenticated,
        IsDoctor,
        IsActiveDoctorProfile,
    ]

    def get_object(self):
        profile = get_doctor_profile(self.request.user)

        if not profile:
            from rest_framework.exceptions import NotFound

            raise NotFound("Doctor profile not found.")

        return profile


class DoctorProfileUpdateView(APIView):
    permission_classes = [
        permissions.IsAuthenticated,
        IsDoctor,
        IsActiveDoctorProfile,
    ]

    def patch(self, request):
        profile = get_doctor_profile(request.user)

        if not profile:
            return Response(
                {"detail": "Doctor profile not found."},
                status=404,
            )

        serializer = DoctorProfileUpdateSerializer(
            profile,
            data=request.data,
            partial=True,
        )

        serializer.is_valid(raise_exception=True)

        updated_profile = update_doctor_profile(
            profile,
            serializer.validated_data,
        )

        return Response(
            DoctorProfileSerializer(updated_profile).data
        )