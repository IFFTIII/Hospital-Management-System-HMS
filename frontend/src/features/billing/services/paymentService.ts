import { apiRequest } from "@/lib/api/api-client";
import type { CollectPaymentInput, Payment } from "../types/payment.types";

export const paymentService = {
  list: () => apiRequest<Payment[]>("billing/payments/"),
  get: (id: string) => apiRequest<Payment>(`billing/payments/${id}/`),
  collect: (data: CollectPaymentInput) =>
    apiRequest<Payment>("billing/payments/collect/", { method: "POST", body: JSON.stringify(data) }),
};
