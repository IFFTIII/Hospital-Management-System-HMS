from .models import Department, DepartmentMembership


def get_departments(*, active_only=True):
    queryset = Department.objects.all()

    if active_only:
        queryset = queryset.filter(is_active=True)

    return queryset


def get_department(*, department_id):
    return Department.objects.filter(pk=department_id).first()


def get_user_departments(*, user, active_only=True):
    queryset = DepartmentMembership.objects.filter(user=user).select_related("department", "user")

    if active_only:
        queryset = queryset.filter(
            is_active=True,
            department__is_active=True,
        )

    return queryset


def get_department_members(*, department, active_only=True):
    queryset = DepartmentMembership.objects.filter(department=department).select_related(
        "user", "department"
    )

    if active_only:
        queryset = queryset.filter(
            is_active=True,
            user__is_active=True,
        )

    return queryset
