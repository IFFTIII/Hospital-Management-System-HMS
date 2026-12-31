from rest_framework import serializers
from .models import Appointment

class AppointmentSerializer(serializers.ModelSerializer):
    patient_mrn = serializers.CharField(source="patient.mrn", read_only=True)
    patient_first_name = serializers.CharField(source="patient.first_name", read_only=True)
    patient_last_name = serializers.CharField(source="patient.last_name", read_only=True)
    doctor_name = serializers.SerializerMethodField()
    department = serializers.CharField(source="department_name")

    class Meta:
        model = Appointment
        fields = (
            "id", "patient", "patient_mrn", "patient_first_name", "patient_last_name",
            "doctor", "doctor_name", "department", "appointment_date", "appointment_time",
            "reason", "status", "payment_status", "consultation_fee", "created_at",
        )
        read_only_fields = ("id", "status", "payment_status", "created_at")

    def get_doctor_name(self, obj):
        return obj.doctor.get_full_name() or getattr(obj.doctor, "email", str(obj.doctor))

    def validate(self, attrs):
        request = self.context.get("request")
        patient = attrs.get("patient", getattr(self.instance, "patient", None))
        if patient and not patient.is_active:
            raise serializers.ValidationError({"patient": "This patient record is inactive."})
        if request and request.method == "POST":
            attrs["created_by"] = request.user
        return attrs

    def create(self, validated_data):
        return Appointment.objects.create(**validated_data)
