# HMS Patients backend app

This package provides a first working patient-registration vertical slice for a single-hospital deployment.

## Included
- Patient model and yearly MRN counter
- Server-side registration validation
- Transactional MRN allocation
- Conservative exact-match duplicate warning (HTTP 409)
- Authenticated registration, search, detail, update and MRN lookup APIs
- Basic model, service and API tests

## Important integration assumptions
1. Django imports this app as `apps.patients` and its app label is `patients`.
2. Django REST Framework is installed and configured.
3. The project uses an authenticated DRF session/token authentication setup.
4. The hospital currently uses one central patient registry. Organization/department scoping and role-specific permissions must be added after checking the actual `organization` and `accounts` models.
5. Audit-log integration is not included because the project's audit API/model has not been inspected.
6. Duplicate detection is deliberately conservative. A 409 response requires staff review; this app does not automatically merge patient records.
7. The app does not create appointments, payments, consultation tokens or lab tokens.

## Installation
Add `apps.patients.apps.PatientsConfig` to `INSTALLED_APPS`.

Include the URL patterns in the project's API URL configuration:

```python
path("api/v1/patients/", include("apps.patients.urls")),
```

Then run:

```powershell
python manage.py makemigrations patients
python manage.py migrate
python manage.py check
python manage.py test apps.patients
```

## Endpoints
- `POST /api/v1/patients/` — register a patient
- `GET /api/v1/patients/search/?search=...` — search active patients
- `GET /api/v1/patients/<uuid>/` — retrieve patient
- `PATCH /api/v1/patients/<uuid>/` — update patient
- `GET /api/v1/patients/mrn/<mrn>/` — retrieve by MRN

The POST response includes a top-level `mrn` field for the existing frontend callback, plus a `patient` object and `detail`.

## Frontend note
The current frontend `RegisterPatient` callback expects a Promise resolving to `{ mrn: string }`. The API returns `{ mrn, patient, detail }`, so the service adapter should return only `{ mrn: response.mrn }` to the form.

## Before production
Add organization-level queryset scoping, staff role permissions, audit events, stronger duplicate review workflow, and integration tests against the actual authentication and organization models. Review clinical privacy and retention policies.
