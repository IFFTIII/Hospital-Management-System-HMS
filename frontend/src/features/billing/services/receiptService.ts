import { apiRequest } from "@/lib/api/api.client";
import type { Receipt } from "../types/receipt.types";

export const receiptService = {
  get: (id: string) => apiRequest<Receipt>(`billing/receipts/${id}/`),
  recordReprint: (id: string, reason: string) =>
    apiRequest<Receipt>(`billing/receipts/${id}/reprint/`, { method: "POST", body: JSON.stringify({ reason }) }),
};
