from rest_framework import serializers
from apps.appointments.models import Appointment
from .models import ConsultationToken, QueueEntry

class CheckInSearchSerializer(serializers.ModelSerializer):
    patient_name = serializers.SerializerMethodField()
    mrn = serializers.CharField(source="patient.mrn", read_only=True)
    token_number = serializers.SerializerMethodField()
    doctor_name = serializers.SerializerMethodField()
    department_name = serializers.CharField(source="department_name", read_only=True)
    appointment_id = serializers.UUIDField(source="id", read_only=True)

    class Meta:
        model = Appointment
        fields = ("id", "appointment_id", "patient_name", "mrn", "token_number", "doctor_name", "department_name", "status", "payment_status")

    def get_patient_name(self, obj):
        return f"{obj.patient.first_name} {obj.patient.last_name}".strip()

    def get_token_number(self, obj):
        token = getattr(obj, "consultation_token", None)
        return token.token_number if token else ""

    def get_doctor_name(self, obj):
        return obj.doctor.get_full_name() or getattr(obj.doctor, "email", str(obj.doctor))

class QueueEntrySerializer(serializers.ModelSerializer):
    token_number = serializers.CharField(source="token.token_number", read_only=True)
    patient_name = serializers.SerializerMethodField()
    mrn = serializers.CharField(source="token.appointment.patient.mrn", read_only=True)
    doctor_name = serializers.SerializerMethodField()
    department_name = serializers.CharField(source="token.appointment.department_name", read_only=True)
    appointment_id = serializers.UUIDField(source="token.appointment_id", read_only=True)

    class Meta:
        model = QueueEntry
        fields = ("id", "token_number", "patient_name", "mrn", "doctor_name", "department_name", "status", "appointment_id")

    def get_patient_name(self, obj):
        patient = obj.token.appointment.patient
        return f"{patient.first_name} {patient.last_name}".strip()

    def get_doctor_name(self, obj):
        doctor = obj.token.appointment.doctor
        return doctor.get_full_name() or getattr(doctor, "email", str(doctor))

class ConsultationTokenSerializer(serializers.ModelSerializer):
    patient_name = serializers.SerializerMethodField()
    mrn = serializers.CharField(source="appointment.patient.mrn", read_only=True)
    doctor_name = serializers.SerializerMethodField()
    department_name = serializers.CharField(source="appointment.department_name", read_only=True)
    appointment_date = serializers.DateField(source="appointment.appointment_date", read_only=True)
    appointment_time = serializers.TimeField(source="appointment.appointment_time", read_only=True)
    payment_status = serializers.CharField(source="appointment.payment_status", read_only=True)

    class Meta:
        model = ConsultationToken
        fields = ("id", "token_number", "patient_name", "mrn", "doctor_name", "department_name", "appointment_date", "appointment_time", "payment_status", "issued_at")

    def get_patient_name(self, obj):
        patient = obj.appointment.patient
        return f"{patient.first_name} {patient.last_name}".strip()

    def get_doctor_name(self, obj):
        doctor = obj.appointment.doctor
        return doctor.get_full_name() or getattr(doctor, "email", str(doctor))
