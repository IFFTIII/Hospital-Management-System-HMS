import { apiRequest } from "@/lib/api/api.client";
import type { CreateRefundInput, Refund } from "../types/refund.types";

export const refundService = {
  list: () => apiRequest<Refund[]>("billing/refunds/"),
  create: (data: CreateRefundInput) =>
    apiRequest<Refund>("billing/refunds/", { method: "POST", body: JSON.stringify(data) }),
};
