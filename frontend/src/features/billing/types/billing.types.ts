import type { Invoice } from "./invoice.types";
import type { Payment } from "./payment.types";
import type { Refund } from "./refund.types";

export interface BillingDashboardSummary {
  collected_today: number;
  pending_invoices: number;
  paid_invoices: number;
  refund_requests: number;
}

export interface PatientBillingData {
  patient_id: string;
  patient_name: string;
  mrn: string;
  invoices: Invoice[];
  payments: Payment[];
  outstanding_balance: number;
  total_paid: number;
}

export interface Paginated<T> {
  results: T[];
  count: number;
  next?: string | null;
  previous?: string | null;
}
