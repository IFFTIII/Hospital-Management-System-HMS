from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from .models import DoctorProfile

User = get_user_model()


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
        read_only_fields = fields

    def get_user_display_name(self, obj):
        return (
            obj.user.get_full_name()
            or obj.user.email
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


class AdminDoctorSerializer(serializers.ModelSerializer):
    first_name = serializers.CharField(
        source="user.first_name",
        read_only=True,
    )

    last_name = serializers.CharField(
        source="user.last_name",
        read_only=True,
    )

    email = serializers.EmailField(
        source="user.email",
        read_only=True,
    )

    class Meta:
        model = DoctorProfile
        fields = [
            "id",
            "doctor_code",
            "first_name",
            "last_name",
            "email",
            "phone",
            "specialty",
            "qualification",
            "license_number",
            "department_name",
            "bio",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "created_at",
            "updated_at",
        ]


class AdminDoctorCreateSerializer(serializers.Serializer):
    first_name = serializers.CharField(max_length=150)
    last_name = serializers.CharField(max_length=150)
    email = serializers.EmailField()
    password = serializers.CharField(
        write_only=True,
        trim_whitespace=False,
    )

    doctor_code = serializers.CharField(max_length=30)
    specialty = serializers.CharField(
        max_length=150,
        required=False,
        allow_blank=True,
    )
    qualification = serializers.CharField(
        max_length=255,
        required=False,
        allow_blank=True,
    )
    license_number = serializers.CharField(
        max_length=100,
        required=False,
        allow_blank=True,
        allow_null=True,
    )
    department_name = serializers.CharField(
        max_length=150,
        required=False,
        allow_blank=True,
    )
    phone = serializers.CharField(
        max_length=30,
        required=False,
        allow_blank=True,
    )
    bio = serializers.CharField(
        required=False,
        allow_blank=True,
    )

    def validate_email(self, value):
        email = value.strip().lower()

        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError(
                "An account with this email already exists."
            )

        return email

    def validate_password(self, value):
        validate_password(value)
        return value

    def validate_doctor_code(self, value):
        value = value.strip()

        if DoctorProfile.objects.filter(
            doctor_code__iexact=value
        ).exists():
            raise serializers.ValidationError(
                "This doctor code is already registered."
            )

        return value

    def create(self, validated_data):
        from .services import create_doctor_account

        return create_doctor_account(**validated_data)


class AdminDoctorUpdateSerializer(serializers.ModelSerializer):
    first_name = serializers.CharField(
        source="user.first_name",
        required=False,
        max_length=150,
    )

    last_name = serializers.CharField(
        source="user.last_name",
        required=False,
        max_length=150,
    )

    email = serializers.EmailField(
        source="user.email",
        required=False,
    )

    class Meta:
        model = DoctorProfile
        fields = [
            "first_name",
            "last_name",
            "email",
            "phone",
            "specialty",
            "qualification",
            "license_number",
            "department_name",
            "bio",
        ]

    def validate_email(self, value):
        user_data = self.initial_data.get("email")
        email = value.strip().lower()

        if User.objects.filter(
            email__iexact=email
        ).exclude(
            pk=self.instance.user_id
        ).exists():
            raise serializers.ValidationError(
                "This email is already registered."
            )

        return email

    def update(self, instance, validated_data):
        from django.db import transaction

        user_data = validated_data.pop("user", {})

        with transaction.atomic():
            user = instance.user

            for field, value in user_data.items():
                setattr(user, field, value)

            if user_data:
                user.save()

            for field, value in validated_data.items():
                setattr(instance, field, value)

            instance.save()

        return instance