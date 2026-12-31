from django.shortcuts import get_object_or_404
from rest_framework import generics
from rest_framework.permissions import IsAuthenticated
from .filters import AppointmentQueryFilter
from .models import Appointment
from .permissions import IsAuthenticatedAppointmentStaff
from .serializers import AppointmentSerializer

class AppointmentListCreateView(generics.ListCreateAPIView):
    serializer_class = AppointmentSerializer
    permission_classes = (IsAuthenticated, IsAuthenticatedAppointmentStaff)
    filter_backends = (AppointmentQueryFilter,)

    def get_queryset(self):
        return Appointment.objects.select_related("patient", "doctor").all()

class AppointmentDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = AppointmentSerializer
    permission_classes = (IsAuthenticated, IsAuthenticatedAppointmentStaff)
    queryset = Appointment.objects.select_related("patient", "doctor").all()
    http_method_names = ("get", "patch", "head", "options")
