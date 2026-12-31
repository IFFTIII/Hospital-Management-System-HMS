from django.utils import timezone
from rest_framework import serializers

from .models import Patient


class PatientRegistrationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = (
            "id",
            "mrn",
            "first_name",
            "last_name",
            "date_of_birth",
            "gender",
            "marital_status",
            "phone",
            "email",
            "address",
            "blood_group",
            "allergies",
            "medical_notes",
            "emergency_contact_name",
            "emergency_contact_relationship",
            "emergency_contact_phone",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("id", "mrn", "created_at", "updated_at")

    def validate_first_name(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError("First name is required.")
        return value

    def validate_last_name(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError("Last name is required.")
        return value

    def validate_phone(self, value):
        value = value.strip()
        if not value:
            raise serializers.ValidationError("Phone number is required.")
        return value

    def validate_email(self, value):
        return value.strip().lower()

    def validate_date_of_birth(self, value):
        if value > timezone.localdate():
            raise serializers.ValidationError("Date of birth cannot be in the future.")
        return value

    def validate(self, attrs):
        name = attrs.get("emergency_contact_name", "").strip()
        phone = attrs.get("emergency_contact_phone", "").strip()
        relationship = attrs.get("emergency_contact_relationship", "").strip()

        if phone and not name:
            raise serializers.ValidationError({
                "emergency_contact_name": "Enter the emergency contact name."
            })
        if name and not phone:
            raise serializers.ValidationError({
                "emergency_contact_phone": "Enter the emergency contact phone."
            })
        if relationship and not name:
            raise serializers.ValidationError({
                "emergency_contact_name": "Enter the emergency contact name."
            })
        return attrs


class PatientListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = (
            "id",
            "mrn",
            "first_name",
            "last_name",
            "date_of_birth",
            "gender",
            "phone",
            "email",
            "created_at",
        )
        read_only_fields = fields


class PatientUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Patient
        fields = (
            "first_name",
            "last_name",
            "date_of_birth",
            "gender",
            "marital_status",
            "phone",
            "email",
            "address",
            "blood_group",
            "allergies",
            "medical_notes",
            "emergency_contact_name",
            "emergency_contact_relationship",
            "emergency_contact_phone",
        )

    def validate_date_of_birth(self, value):
        if value > timezone.localdate():
            raise serializers.ValidationError("Date of birth cannot be in the future.")
        return value
