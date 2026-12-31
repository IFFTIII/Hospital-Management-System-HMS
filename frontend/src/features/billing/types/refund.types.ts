export type RefundStatus = "requested" | "approved" | "rejected" | "processed";
export interface Refund {
  id: string;
  payment_id: string;
  invoice_number: string;
  patient_name: string;
  amount: number;
  reason: string;
  status: RefundStatus;
  requested_at: string;
}
export interface CreateRefundInput {
  payment_id: string;
  amount: number;
  reason: string;
}
