from django.db import IntegrityError, transaction
from django.db.models import F
from django.utils import timezone

from .models import Patient, PatientMRNCounter


class DuplicatePatientError(Exception):
    def __init__(self, patient: Patient):
        self.patient = patient
        super().__init__(
            f"A possible matching patient already exists (MRN: {patient.mrn}). "
            "Review the existing record before creating another."
        )


def _next_mrn() -> str:
    """Allocate an MRN in a transaction; relies on PostgreSQL row locking."""
    year = timezone.localdate().year

    # Create the yearly counter safely if this is the first registration of the year.
    try:
        with transaction.atomic():
            PatientMRNCounter.objects.get_or_create(
                year=year,
                defaults={"last_number": 0},
            )
    except IntegrityError:
        # Another request may have created the same yearly row concurrently.
        pass

    counter = PatientMRNCounter.objects.select_for_update().get(year=year)
    counter.last_number = F("last_number") + 1
    counter.save(update_fields=["last_number"])
    counter.refresh_from_db(fields=["last_number"])
    return f"HMS-{year}-{counter.last_number:06d}"


def find_possible_duplicate(data: dict) -> Patient | None:
    """Conservative exact-match check; it does not merge or overwrite records."""
    first_name = (data.get("first_name") or "").strip()
    last_name = (data.get("last_name") or "").strip()
    phone = (data.get("phone") or "").strip()
    date_of_birth = data.get("date_of_birth")

    if not (first_name and last_name and phone and date_of_birth):
        return None

    return (
        Patient.objects.filter(
            first_name__iexact=first_name,
            last_name__iexact=last_name,
            phone=phone,
            date_of_birth=date_of_birth,
            is_active=True,
        )
        .order_by("created_at")
        .first()
    )


@transaction.atomic
def register_patient(*, validated_data: dict) -> Patient:
    duplicate = find_possible_duplicate(validated_data)
    if duplicate:
        raise DuplicatePatientError(duplicate)

    patient = Patient(mrn=_next_mrn(), **validated_data)
    patient.save(force_insert=True)
    return patient
