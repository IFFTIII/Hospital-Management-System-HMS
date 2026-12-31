# HMS Billing & Payments frontend scaffold

## Copy into the project
- Copy `features/billing` into `frontend/src/features/billing/`.
- Copy `app/dashboard/billing` into `frontend/src/app/dashboard/billing/`.

## API client
Services import the existing shared client from:
`@/lib/api/api.client`

The scaffold expects that module to export:
`apiRequest<T>(path: string, options?: RequestInit): Promise<T>`

## Important: API contract is provisional
The service paths under `features/billing/services/` are proposed frontend contracts:
- `billing/dashboard/`
- `billing/patients/{id}/`
- `billing/invoices/`
- `billing/invoices/{id}/`
- `billing/payments/`
- `billing/payments/{id}/`
- `billing/payments/collect/`
- `billing/receipts/{id}/`
- `billing/receipts/{id}/reprint/`
- `billing/refunds/`

These endpoints must be aligned with the actual Django billing app before integration. Response types assume raw arrays for list endpoints; adapt them if DRF pagination returns `{ results, count, next, previous }`.

## Safety and workflow
- This frontend never generates patient MRNs or official consultation/lab tokens.
- Payment collection is only a request to the backend. The backend must validate invoice balance, payment method, permissions, and transactionally persist payment.
- The backend must be the only authority that marks an invoice paid and triggers token eligibility.
- A receipt reprint should be audited server-side. The current receipt print button uses the browser print dialog; it does not create an audit record.
- Do not use client-side payment status as proof that a token can be issued.
- Do not add payment gateway credentials or sensitive patient/payment information to localStorage.

## Styling
Uses the project's existing Tailwind v4 tokens and CSS variables, including `--surface`, `--surface-secondary`, `--border`, `--foreground`, and `--muted-foreground`, plus `bg-burgundy-700`. If your project uses different token names, map these to the existing theme rather than adding duplicate global theme definitions.

## Build note
This scaffold is generated without access to your current repository. Run `npm run build` after copying, then share any TypeScript/build errors for adjustment.
