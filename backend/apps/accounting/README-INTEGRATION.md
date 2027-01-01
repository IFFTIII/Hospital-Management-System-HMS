# Accounting backend integration

Copy the `accounting/` directory into `backend/apps/accounting/`.

## Register the app

Add this entry to `INSTALLED_APPS` in `backend/config/settings.py` (preserve existing apps):

```python
"apps.accounting.apps.AccountingConfig",
```

## Register the URLs

In `backend/config/urls.py`, add this include inside the existing `urlpatterns` list:

```python
path("api/v1/accounting/", include("apps.accounting.urls")),
```

Ensure `include` is already imported from `django.urls`. Do not replace the complete URL configuration.

## Create and apply migrations

From the backend directory:

```powershell
python manage.py makemigrations accounting
python manage.py migrate
python manage.py check
python manage.py test apps.accounting
```

## Initial API routes

- `GET /api/v1/accounting/dashboard/`
- CRUD `/api/v1/accounting/accounts/`
- CRUD `/api/v1/accounting/journals/`
- `POST /api/v1/accounting/journals/{id}/post/`
- `POST /api/v1/accounting/journals/{id}/reverse/`
- CRUD `/api/v1/accounting/periods/`
- `POST /api/v1/accounting/periods/{id}/close/`
- `GET /api/v1/accounting/ledger/`
- CRUD `/api/v1/accounting/cash-bank/accounts/`
- CRUD `/api/v1/accounting/cash-bank/transactions/` (read/create only)
- CRUD `/api/v1/accounting/reconciliations/` (read/create only)
- `POST /api/v1/accounting/reconciliations/{id}/complete/`
- `GET /api/v1/accounting/reports/trial-balance/`
- `GET /api/v1/accounting/reports/balance-sheet/`
- `GET /api/v1/accounting/reports/income-statement/`
- `GET /api/v1/accounting/reports/cash-flow/`

## Important implementation boundaries

- This is a starter accounting app, not a certified accounting system.
- It is standalone and does not yet post Billing payments/invoices into the general ledger.
- Cash-flow reporting intentionally returns a placeholder until cash-flow classifications and account mapping rules are agreed.
- Add organization/branch scoping and map permissions to your actual HMS roles before production.
- Review account-code uniqueness and period rules if your hospital needs multiple legal entities.
- Run migrations and tests in your project; this generated archive has not been executed against your existing repository.
