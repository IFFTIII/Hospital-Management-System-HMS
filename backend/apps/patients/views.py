from django.db import IntegrityError
from django.db.models import Q
from rest_framework import generics, permissions, status
from rest_framework.exceptions import APIException, NotFound
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Patient
from .serializers import (
    PatientListSerializer,
    PatientRegistrationSerializer,
    PatientUpdateSerializer,
)
from .services import DuplicatePatientError, register_patient


class PatientRegistrationView(APIView):
    permission_classes = (permissions.IsAuthenticated,)

    def post(self, request):
        serializer = PatientRegistrationSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        try:
            patient = register_patient(validated_data=serializer.validated_data)
        except DuplicatePatientError as exc:
            return Response(
                {
                    "code": "possible_duplicate_patient",
                    "detail": str(exc),
                    "existing_patient": {
                        "id": str(exc.patient.id),
                        "mrn": exc.patient.mrn,
                        "first_name": exc.patient.first_name,
                        "last_name": exc.patient.last_name,
                    },
                },
                status=status.HTTP_409_CONFLICT,
            )
        except IntegrityError:
            raise APIException(
                "The patient could not be saved because of a database conflict. "
                "Please retry or contact an administrator."
            )

        return Response(
            {
                "mrn": patient.mrn,
                "patient": PatientRegistrationSerializer(patient).data,
                "detail": "Patient registered successfully.",
            },
            status=status.HTTP_201_CREATED,
        )


class PatientListView(generics.ListAPIView):
    serializer_class = PatientListSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_queryset(self):
        queryset = Patient.objects.filter(is_active=True)
        search = self.request.query_params.get("search", "").strip()
        if search:
            queryset = queryset.filter(
                Q(mrn__icontains=search)
                | Q(first_name__icontains=search)
                | Q(last_name__icontains=search)
                | Q(phone__icontains=search)
                | Q(email__icontains=search)
            )
        return queryset


class PatientDetailView(generics.RetrieveUpdateAPIView):
    queryset = Patient.objects.filter(is_active=True)
    permission_classes = (permissions.IsAuthenticated,)
    lookup_field = "pk"

    def get_serializer_class(self):
        if self.request.method in ("PUT", "PATCH"):
            return PatientUpdateSerializer
        return PatientRegistrationSerializer

    def get_object(self):
        try:
            return super().get_object()
        except Patient.DoesNotExist:
            raise NotFound("Patient not found.")


class PatientByMRNView(APIView):
    permission_classes = (permissions.IsAuthenticated,)

    def get(self, request, mrn):
        try:
            patient = Patient.objects.get(mrn=mrn, is_active=True)
        except Patient.DoesNotExist:
            raise NotFound("Patient not found.")
        return Response(PatientRegistrationSerializer(patient).data)
