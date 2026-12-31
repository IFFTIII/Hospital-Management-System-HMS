import type { InvoiceStatus } from "../types/invoice.types";

export function getInvoiceStatusLabel(status: InvoiceStatus): string {
  return status.replaceAll("_", " ").replace(/\\b\\w/g, (letter) => letter.toUpperCase());
}

export function getInvoiceBalance(total: number, paidAmount: number): number {
  return Math.max(0, total - paidAmount);
}
