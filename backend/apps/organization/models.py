from django.conf import settings
from django.db import models
from django.db.models import Q
from django.db.models.functions import Lower


class Department(models.Model):
    name = models.CharField(max_length=150)
    code = models.SlugField(max_length=30)
    description = models.TextField(blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        db_table = "organization_department"
        ordering = ["name"]
        permissions = [
            ("deactivate_department", "Can deactivate departments"),
        ]
        constraints = [
            models.UniqueConstraint(
                Lower("name"),
                name="organization_department_name_ci_unique",
            ),
            models.UniqueConstraint(
                Lower("code"),
                name="organization_department_code_ci_unique",
            ),
        ]

    def save(self, *args, **kwargs):
        self.name = self.name.strip()
        self.code = self.code.strip().lower()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.name} ({self.code})"


class DepartmentMembership(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="department_memberships",
    )
    department = models.ForeignKey(
        Department,
        on_delete=models.PROTECT,
        related_name="memberships",
    )
    is_primary = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    assigned_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "organization_department_membership"
        ordering = ["department__name", "user__email"]
        permissions = [
            ("manage_department_memberships", "Can manage department memberships"),
        ]
        constraints = [
            models.UniqueConstraint(
                fields=["user", "department"],
                name="organization_membership_user_department_unique",
            ),
            models.UniqueConstraint(
                fields=["user"],
                condition=Q(is_primary=True),
                name="organization_membership_one_primary_per_user",
            ),
            models.CheckConstraint(
                condition=Q(is_primary=False) | Q(is_active=True),
                name="organization_membership_primary_must_be_active",
            ),
        ]

    def __str__(self):
        return f"{self.user.email} - {self.department.name}"
