
from .models import AuditLog


def log_audit_event(
    *,
    actor=None,
    action,
    object_type,
    object_id=None,
    description="",
    request=None,
    metadata=None,
    request_id="",
):
    """
    Create an audit event.

    The caller should invoke this inside the business transaction
    when the audit event must commit or roll back with that operation.
    """

    if not object_type:
        raise ValueError("object_type is required.")

    if not action:
        raise ValueError("action is required.")

    if metadata is None:
        metadata = {}

    if not isinstance(metadata, dict):
        raise ValueError("metadata must be a dictionary.")

    ip_address = None
    user_agent = ""

    if request is not None:
        ip_address = request.META.get("REMOTE_ADDR")

        user_agent = request.META.get(
            "HTTP_USER_AGENT",
            "",
        )[:500]

        if not request_id:
            request_id = request.META.get(
                "HTTP_X_REQUEST_ID",
                "",
            )

        if actor is None:
            request_user = getattr(request, "user", None)

            if (
                request_user is not None
                and request_user.is_authenticated
            ):
                actor = request_user

    return AuditLog.objects.create(
        actor=actor,
        action=action,
        object_type=str(object_type)[:150],
        object_id=(
            str(object_id)[:100]
            if object_id is not None
            else None
        ),
        description=description,
        ip_address=ip_address,
        user_agent=user_agent,
        request_id=request_id,
        metadata=metadata,
    )


def log_user_created(*, actor, user, request=None):
    return log_audit_event(
        actor=actor,
        action=AuditLog.Action.CREATE,
        object_type="User",
        object_id=user.pk,
        description=f"User account created: {user.email}",
        request=request,
        metadata={
            "email": user.email,
        },
    )


def log_user_updated(
    *,
    actor,
    user,
    changed_fields=None,
    request=None,
):
    return log_audit_event(
        actor=actor,
        action=AuditLog.Action.UPDATE,
        object_type="User",
        object_id=user.pk,
        description=f"User account updated: {user.email}",
        request=request,
        metadata={
            "changed_fields": changed_fields or [],
        },
    )


def log_user_deactivated(*, actor, user, request=None):
    return log_audit_event(
        actor=actor,
        action=AuditLog.Action.DEACTIVATE,
        object_type="User",
        object_id=user.pk,
        description=f"User account deactivated: {user.email}",
        request=request,
        metadata={
            "email": user.email,
        },
    )


def log_user_activated(*, actor, user, request=None):
    return log_audit_event(
        actor=actor,
        action=AuditLog.Action.ACTIVATE,
        object_type="User",
        object_id=user.pk,
        description=f"User account activated: {user.email}",
        request=request,
        metadata={
            "email": user.email,
        },
    )


def log_role_created(*, actor, role, request=None):
    return log_audit_event(
        actor=actor,
        action=AuditLog.Action.CREATE,
        object_type="Role",
        object_id=role.pk,
        description=f"Role created: {role.name}",
        request=request,
        metadata={
            "role_name": role.name,
        },
    )


def log_role_updated(*, actor, role, request=None):
    return log_audit_event(
        actor=actor,
        action=AuditLog.Action.UPDATE,
        object_type="Role",
        object_id=role.pk,
        description=f"Role updated: {role.name}",
        request=request,
        metadata={
            "role_name": role.name,
        },
    )


def log_role_deleted(*, actor, role_id, role_name, request=None):
    return log_audit_event(
        actor=actor,
        action=AuditLog.Action.DELETE,
        object_type="Role",
        object_id=role_id,
        description=f"Role deleted: {role_name}",
        request=request,
        metadata={
            "role_name": role_name,
        },
    )
