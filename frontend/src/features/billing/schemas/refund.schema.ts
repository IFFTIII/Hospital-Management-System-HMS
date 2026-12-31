import type { CreateRefundInput } from "../types/refund.types";
export function validateRefund(values: CreateRefundInput): string[] {
  const errors: string[] = [];
  if (!values.payment_id.trim()) errors.push("Payment is required.");
  if (!Number.isFinite(values.amount) || values.amount <= 0) errors.push("Enter a refund amount greater than zero.");
  if (!values.reason.trim()) errors.push("Enter a refund reason.");
  return errors;
}
