import { apiRequest } from "@/lib/api/api-client";
import type { ReceptionSummary } from "../types/reception.types";

export const receptionService = {
  summary: () => apiRequest<ReceptionSummary>("reception/summary/"),
};
