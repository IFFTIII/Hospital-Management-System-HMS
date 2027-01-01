
import type { Invoice } from "./invoice.types";
import type { Payment } from "./payment.types";
import type { Refund } from "./refund.types";

export interface BillingDashboardSummary {
  date: string;
  total_collected: number;
  collected_today: number;
  collected_this_month: number;
  outstanding_balance: number;
  total_refunded: number;
  pending_refunds: number;
  payment_count_today: number;
  invoice_count: number;
  pending_invoice_count: number;
  partially_paid_invoice_count: number;
  paid_invoice_count: number;
  cancelled_invoice_count: number;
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
