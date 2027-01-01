from rest_framework import serializers

from .models import DoctorProfile


class DoctorProfileSerializer(serializers.ModelSerializer):
    user_email = serializers.EmailField(
        source="user.email",
        read_only=True,
    )

    user_display_name = serializers.SerializerMethodField()

    class Meta:
        model = DoctorProfile
        fields = [
            "id",
            "doctor_code",
            "user_email",
            "user_display_name",
            "specialty",
            "qualification",
            "license_number",
            "department_name",
            "phone",
            "bio",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "doctor_code",
            "user_email",
            "user_display_name",
            "is_active",
            "created_at",
            "updated_at",
        ]

    def get_user_display_name(self, obj):
        user = obj.user

        if hasattr(user, "get_full_name"):
            full_name = user.get_full_name()

            if full_name:
                return full_name

        return (
            getattr(user, "email", None)
            or str(user)
        )


class DoctorProfileUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = DoctorProfile
        fields = [
            "specialty",
            "qualification",
            "license_number",
            "department_name",
            "phone",
            "bio",
        ]