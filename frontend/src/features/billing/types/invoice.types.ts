export type InvoiceType = "consultation" | "laboratory";
export type InvoiceStatus = "pending" | "partially_paid" | "paid" | "cancelled" | "refunded";

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unit_price: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoice_number: string;
  patient_id: string;
  patient_name: string;
  mrn: string;
  appointment_id?: string | null;
  type: InvoiceType;
  status: InvoiceStatus;
  subtotal: number;
  discount: number;
  total: number;
  paid_amount: number;
  balance: number;
  currency: string;
  created_at: string;
  items: InvoiceItem[];
}
