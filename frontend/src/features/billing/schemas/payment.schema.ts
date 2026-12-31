import type { CollectPaymentInput } from "../types/payment.types";
export function validatePayment(values: CollectPaymentInput): string[] {
  const errors: string[] = [];
  if (!values.invoice_id.trim()) errors.push("Invoice is required.");
  if (!Number.isFinite(values.amount) || values.amount <= 0) errors.push("Enter a payment amount greater than zero.");
  if (!values.method) errors.push("Select a payment method.");
  return errors;
}
