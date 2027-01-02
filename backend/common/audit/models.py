
import uuid

from django.conf import settings
from django.db import models


class AuditLog(models.Model):

    class Action(models.TextChoices):
        CREATE = "CREATE", "Create"
        UPDATE = "UPDATE", "Update"
        DELETE = "DELETE", "Delete"
        VIEW = "VIEW", "View"
        LOGIN = "LOGIN", "Login"
        LOGOUT = "LOGOUT", "Logout"
        ACTIVATE = "ACTIVATE", "Activate"
        DEACTIVATE = "DEACTIVATE", "Deactivate"
        APPROVE = "APPROVE", "Approve"
        REJECT = "REJECT", "Reject"
        EXPORT = "EXPORT", "Export"
        PRINT = "PRINT", "Print"
        OTHER = "OTHER", "Other"

    id = models.UUIDField(
        primary_key=True,
        default=uuid.uuid4,
        editable=False,
    )

    actor = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="audit_logs",
    )

    action = models.CharField(
        max_length=30,
        choices=Action.choices,
        db_index=True,
    )

    object_type = models.CharField(
        max_length=150,
        db_index=True,
    )

    object_id = models.CharField(
        max_length=100,
        null=True,
        blank=True,
        db_index=True,
    )

    description = models.TextField(
        blank=True,
    )

    ip_address = models.GenericIPAddressField(
        null=True,
        blank=True,
    )

    user_agent = models.CharField(
        max_length=500,
        blank=True,
    )

    request_id = models.CharField(
        max_length=100,
        blank=True,
        db_index=True,
    )

    metadata = models.JSONField(
        default=dict,
        blank=True,
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        db_index=True,
    )

    class Meta:
        db_table = "common_audit_log"

        ordering = ["-created_at"]

        indexes = [
            models.Index(
                fields=["actor", "-created_at"],
                name="audit_actor_created_idx",
            ),
            models.Index(
                fields=["action", "-created_at"],
                name="audit_action_created_idx",
            ),
            models.Index(
                fields=["object_type", "object_id"],
                name="audit_object_idx",
            ),
        ]

        permissions = [
            (
                "view_all_audit_logs",
                "Can view all audit logs",
            ),
            (
                "export_audit_logs",
                "Can export audit logs",
            ),
        ]

    def __str__(self):
        actor_email = (
            self.actor.email
            if self.actor_id
            else "System"
        )

        return (
            f"{actor_email} - "
            f"{self.action} - "
            f"{self.object_type}"
        )

    def save(self, *args, **kwargs):
        """
        Audit records are append-only.

        New records can be created, but existing records
        cannot be modified through model.save().
        """

        if not isinstance(self.metadata, dict):
            raise ValueError(
                "Audit metadata must be a dictionary."
            )

        if self.pk and type(self).objects.filter(
            pk=self.pk
        ).exists():
            raise RuntimeError(
                "Existing audit records cannot be modified."
            )

        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        """
        Prevent normal instance-level deletion of audit records.
        """

        raise RuntimeError(
            "Audit records cannot be deleted."
        )
    def save(self, *args, **kwargs):
        if not isinstance(self.metadata, dict):
            raise ValueError("Audit metadata must be a dictionary.")

        if not self._state.adding:
            raise RuntimeError("Audit log entries are immutable.")

        return super().save(*args, **kwargs)