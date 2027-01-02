
from django.db.models import Q
from rest_framework import generics, status
from rest_framework.exceptions import NotFound
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from rest_framework.response import Response

from apps.doctors.models import DoctorProfile
from apps.doctors.permissions import (
    IsDoctor,
    IsActiveDoctorProfile,
)
from apps.doctors.serializers import (
    DoctorProfileSerializer,
    DoctorProfileUpdateSerializer,
    AdminDoctorSerializer,
    AdminDoctorCreateSerializer,
    AdminDoctorUpdateSerializer,
)
from apps.doctors.selectors import (
    get_doctor_profile,
)
from apps.doctors.services import (
    update_doctor_profile,
    set_doctor_status,
)


class DoctorDashboardView(generics.GenericAPIView):
    permission_classes = [
        IsAuthenticated,
        IsDoctor,
        IsActiveDoctorProfile,
    ]

    def get(self, request, *args, **kwargs):
        profile = get_doctor_profile(request.user)

        if not profile:
            raise NotFound("Doctor profile not found.")

        from apps.doctors.constants import (
            EMPTY_DOCTOR_DASHBOARD_SUMMARY,
            DOCTOR_INTEGRATION_STATUS,
        )

        return Response({
            "profile": DoctorProfileSerializer(profile).data,
            "summary": EMPTY_DOCTOR_DASHBOARD_SUMMARY,
            "appointments": [],
            "queue": [],
            "schedule": [],
            "recent_patients": [],
            "integration_status": DOCTOR_INTEGRATION_STATUS,
        })


class DoctorMyProfileView(generics.RetrieveAPIView):
    serializer_class = DoctorProfileSerializer

    permission_classes = [
        IsAuthenticated,
        IsDoctor,
        IsActiveDoctorProfile,
    ]

    def get_object(self):
        profile = get_doctor_profile(self.request.user)

        if not profile:
            raise NotFound("Doctor profile not found.")

        return profile


class DoctorProfileUpdateView(generics.GenericAPIView):
    serializer_class = DoctorProfileUpdateSerializer

    permission_classes = [
        IsAuthenticated,
        IsDoctor,
        IsActiveDoctorProfile,
    ]

    def patch(self, request, *args, **kwargs):
        profile = get_doctor_profile(request.user)

        if not profile:
            raise NotFound("Doctor profile not found.")

        serializer = self.get_serializer(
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


class AdminDoctorListCreateView(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated, IsAdminUser]

    queryset = DoctorProfile.objects.select_related("user").all()

    def get_serializer_class(self):
        if self.request.method == "POST":
            return AdminDoctorCreateSerializer

        return AdminDoctorSerializer

    def get_queryset(self):
        queryset = super().get_queryset()

        search = self.request.query_params.get("search")
        is_active = self.request.query_params.get("is_active")
        specialty = self.request.query_params.get("specialty")
        department = self.request.query_params.get("department")

        if search:
            queryset = queryset.filter(
                Q(doctor_code__icontains=search)
                | Q(user__email__icontains=search)
                | Q(user__first_name__icontains=search)
                | Q(user__last_name__icontains=search)
                | Q(specialty__icontains=search)
                | Q(department_name__icontains=search)
            )

        if is_active in ("true", "false"):
            queryset = queryset.filter(
                is_active=(is_active == "true")
            )

        if specialty:
            queryset = queryset.filter(
                specialty__icontains=specialty
            )

        if department:
            queryset = queryset.filter(
                department_name__icontains=department
            )

        return queryset

    def create(self, request, *args, **kwargs):
        input_serializer = self.get_serializer(
            data=request.data
        )
        input_serializer.is_valid(raise_exception=True)

        doctor_profile = input_serializer.save()

        output_serializer = AdminDoctorSerializer(
            doctor_profile,
            context=self.get_serializer_context(),
        )

        return Response(
            output_serializer.data,
            status=status.HTTP_201_CREATED,
        )


class AdminDoctorDetailView(generics.RetrieveUpdateAPIView):
    permission_classes = [IsAuthenticated, IsAdminUser]

    queryset = DoctorProfile.objects.select_related("user").all()
    lookup_field = "id"

    def get_serializer_class(self):
        if self.request.method in ("PUT", "PATCH"):
            return AdminDoctorUpdateSerializer

        return AdminDoctorSerializer


class AdminDoctorStatusView(generics.GenericAPIView):
    permission_classes = [IsAuthenticated, IsAdminUser]
    serializer_class = AdminDoctorSerializer

    def patch(self, request, doctor_id, *args, **kwargs):
        is_active = request.data.get("is_active")

        if not isinstance(is_active, bool):
            return Response(
                {
                    "detail": "is_active must be a boolean."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            profile = DoctorProfile.objects.select_related(
                "user"
            ).get(id=doctor_id)
        except DoctorProfile.DoesNotExist:
            raise NotFound("Doctor not found.")

        profile = set_doctor_status(
            profile,
            is_active=is_active,
        )

        return Response(
            AdminDoctorSerializer(profile).data,
            status=status.HTTP_200_OK,
        )
