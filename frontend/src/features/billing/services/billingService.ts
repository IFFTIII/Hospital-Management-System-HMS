import { apiRequest } from "@/lib/api/api.client";
import type { BillingDashboardSummary, PatientBillingData } from "../types/billing.types";

export const billingService = {
  dashboard: () => apiRequest<BillingDashboardSummary>("billing/dashboard/"),
  patient: (patientId: string) => apiRequest<PatientBillingData>(`billing/patients/${patientId}/`),
};
