from django.db.models import Count
from django.utils import timezone
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from apps.appointments.constants import AppointmentStatus
from apps.appointments.models import Appointment
from .filters import ReceptionSearchFilter
from .models import ConsultationToken
from .permissions import IsAuthenticatedReceptionStaff
from .selectors import find_checkin_appointments, queue_queryset, token_queryset
from .serializers import CheckInSearchSerializer, ConsultationTokenSerializer, QueueEntrySerializer
from .services import check_in_patient, record_token_reprint

class CheckInSearchView(generics.ListAPIView):
    serializer_class = CheckInSearchSerializer
    permission_classes = (IsAuthenticated, IsAuthenticatedReceptionStaff)
    filter_backends = (ReceptionSearchFilter,)
    def get_queryset(self):
        return find_checkin_appointments(self.request.query_params.get("search", ""))

class PatientCheckInView(APIView):
    permission_classes = (IsAuthenticated, IsAuthenticatedReceptionStaff)
    def post(self, request, appointment_id):
        check_in_patient(appointment_id=appointment_id, checked_in_by=request.user)
        return Response({"detail": "Patient checked in."}, status=status.HTTP_200_OK)

class WaitingQueueView(generics.ListAPIView):
    serializer_class = QueueEntrySerializer
    permission_classes = (IsAuthenticated, IsAuthenticatedReceptionStaff)
    queryset = queue_queryset()

class ConsultationTokenListView(generics.ListAPIView):
    serializer_class = ConsultationTokenSerializer
    permission_classes = (IsAuthenticated, IsAuthenticatedReceptionStaff)
    queryset = token_queryset()

class ConsultationTokenDetailView(generics.RetrieveAPIView):
    serializer_class = ConsultationTokenSerializer
    permission_classes = (IsAuthenticated, IsAuthenticatedReceptionStaff)
    queryset = token_queryset()

class ConsultationTokenReprintView(APIView):
    permission_classes = (IsAuthenticated, IsAuthenticatedReceptionStaff)
    def post(self, request, token_id):
        reason = request.data.get("reason", "")
        log = record_token_reprint(token_id=token_id, printed_by=request.user, reason=reason)
        return Response({"detail": "Token reprint recorded.", "reprint_id": str(log.pk)})

class ReceptionSummaryView(APIView):
    permission_classes = (IsAuthenticated, IsAuthenticatedReceptionStaff)
    def get(self, request):
        today = timezone.localdate()
        appointments = Appointment.objects.filter(appointment_date=today)
        return Response({
            "appointments_today": appointments.count(),
            "checked_in": appointments.filter(status=AppointmentStatus.CHECKED_IN).count(),
            "waiting": appointments.filter(status=AppointmentStatus.CHECKED_IN).count(),
            "payment_pending": appointments.filter(payment_status="pending").count(),
        })
