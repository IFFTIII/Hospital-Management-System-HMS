from django.contrib.auth import get_user_model
from django.contrib.auth.models import Group, Permission
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

User = get_user_model()


class UserListSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField()
    roles = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "email",
            "first_name",
            "last_name",
            "full_name",
            "is_active",
            "is_staff",
            "is_superuser",
            "roles",
            "date_joined",
            "last_login",
        ]
        read_only_fields = fields

    def get_full_name(self, obj):
        return obj.get_full_name().strip() or obj.email

    def get_roles(self, obj):
        return [
            {"id": group.id, "name": group.name}
            for group in obj.groups.all()
        ]


class UserCreateSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(
        write_only=True,
        validators=[validate_password],
    )
    first_name = serializers.CharField(max_length=150)
    last_name = serializers.CharField(max_length=150)
    groups = serializers.PrimaryKeyRelatedField(
        queryset=Group.objects.all(),
        many=True,
        required=False,
    )

    def validate_email(self, value):
        value = value.strip().lower()

        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "This email address is already registered."
            )

        return value


class UserUpdateSerializer(serializers.Serializer):
    email = serializers.EmailField(required=False)
    first_name = serializers.CharField(
        max_length=150,
        required=False,
    )
    last_name = serializers.CharField(
        max_length=150,
        required=False,
    )
    groups = serializers.PrimaryKeyRelatedField(
        queryset=Group.objects.all(),
        many=True,
        required=False,
    )

    def validate_email(self, value):
        value = value.strip().lower()

        queryset = User.objects.filter(email__iexact=value)

        if self.instance:
            queryset = queryset.exclude(pk=self.instance.pk)

        if queryset.exists():
            raise serializers.ValidationError(
                "This email address is already registered."
            )

        return value


class PermissionSerializer(serializers.ModelSerializer):
    app_label = serializers.CharField(
        source="content_type.app_label",
        read_only=True,
    )

    class Meta:
        model = Permission
        fields = [
            "id",
            "name",
            "codename",
            "app_label",
        ]


class RoleSerializer(serializers.ModelSerializer):
    permissions = PermissionSerializer(
        many=True,
        read_only=True,
    )

    class Meta:
        model = Group
        fields = [
            "id",
            "name",
            "permissions",
        ]


class RoleCreateSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150)

    permission_ids = serializers.PrimaryKeyRelatedField(
        queryset=Permission.objects.select_related("content_type"),
        many=True,
        source="permissions",
        required=False,
    )

    def validate_name(self, value):
        value = value.strip()

        if Group.objects.filter(name__iexact=value).exists():
            raise serializers.ValidationError(
                "This role already exists."
            )

        return value


class RoleUpdateSerializer(serializers.Serializer):
    name = serializers.CharField(
        max_length=150,
        required=False,
    )

    permission_ids = serializers.PrimaryKeyRelatedField(
        queryset=Permission.objects.select_related("content_type"),
        many=True,
        source="permissions",
        required=False,
    )

    def validate_name(self, value):
        value = value.strip()

        queryset = Group.objects.filter(name__iexact=value)

        if self.instance:
            queryset = queryset.exclude(pk=self.instance.pk)

        if queryset.exists():
            raise serializers.ValidationError(
                "This role already exists."
            )

        return value


class AvailablePermissionSerializer(PermissionSerializer):
    class Meta(PermissionSerializer.Meta):
        fields = [
            "id",
            "name",
            "codename",
            "app_label",
        ]