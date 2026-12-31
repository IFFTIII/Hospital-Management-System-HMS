export type PaymentMethod = "cash" | "card" | "bank_transfer" | "online" | "other";
export type PaymentStatus = "pending" | "paid" | "failed" | "refunded" | "partially_refunded";

export interface Payment {
  id: string;
  invoice_id: string;
  invoice_number: string;
  patient_name: string;
  mrn: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  reference?: string | null;
  received_by?: string | null;
  paid_at?: string | null;
  created_at: string;
}

export interface CollectPaymentInput {
  invoice_id: string;
  amount: number;
  method: PaymentMethod;
  reference?: string;
  notes?: string;
}
