import { apiRequest } from "@/lib/api/api.client";
import type { Invoice } from "../types/invoice.types";

export const invoiceService = {
  list: () => apiRequest<Invoice[]>("billing/invoices/"),
  get: (id: string) => apiRequest<Invoice>(`billing/invoices/${id}/`),
  create: (data: { patient_id: string; type: "consultation" | "laboratory"; appointment_id?: string; notes?: string }) =>
    apiRequest<Invoice>("billing/invoices/", { method: "POST", body: JSON.stringify(data) }),
};
