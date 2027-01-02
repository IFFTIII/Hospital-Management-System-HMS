
import { apiRequest } from "@/lib/api/api-client";

import type {
  Doctor,
  CreateDoctorPayload,
  DoctorListResponse,
  DoctorStatusPayload,
} from "../types/doctor-management.types";

const BASE = "doctors/admin/";

export const doctorManagementService = {
  async list(): Promise<Doctor[]> {
    const response = await apiRequest<
      Doctor[] | DoctorListResponse
    >(BASE);

    return Array.isArray(response)
      ? response
      : response.results ?? [];
  },

  get: (id: string) =>
    apiRequest<Doctor>(`${BASE}${id}/`),

  create: (payload: CreateDoctorPayload) =>
    apiRequest<Doctor>(BASE, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  updateStatus: (id: string, payload: DoctorStatusPayload) =>
    apiRequest<Doctor>(`${BASE}${id}/status/`, {
      method: "PATCH",
      body: JSON.stringify(payload),
    }),
};
