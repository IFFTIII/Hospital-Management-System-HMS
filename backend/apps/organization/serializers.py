from django.contrib.auth import get_user_model
from rest_framework import serializers

from .models import Department, DepartmentMembership

User = get_user_model()


class DepartmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Department
        fields = [
            "id",
            "name",
            "code",
            "description",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "is_active",
            "created_at",
            "updated_at",
        ]


class DepartmentMembershipSerializer(serializers.ModelSerializer):
    user_email = serializers.EmailField(source="user.email", read_only=True)
    department_name = serializers.CharField(
        source="department.name",
        read_only=True,
    )

    user_id = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.filter(is_active=True),
        source="user",
        write_only=True,
    )

    department_id = serializers.PrimaryKeyRelatedField(
        queryset=Department.objects.filter(is_active=True),
        source="department",
        write_only=True,
    )

    class Meta:
        model = DepartmentMembership
        fields = [
            "id",
            "user_id",
            "user_email",
            "department_id",
            "department_name",
            "is_primary",
            "is_active",
            "assigned_at",
        ]
        read_only_fields = [
            "id",
            "is_active",
            "assigned_at",
        ]

    def validate(self, attrs):
        user = attrs.get("user")
        department = attrs.get("department")

        if self.instance is None and user is not None and department is not None:
            if DepartmentMembership.objects.filter(
                user=user,
                department=department,
            ).exists():
                raise serializers.ValidationError(
                    "This user is already assigned to this department."
                )

        return attrs
