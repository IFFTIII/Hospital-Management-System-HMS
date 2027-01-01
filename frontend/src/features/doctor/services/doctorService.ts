import { apiRequest } from "@/lib/api/api-client";

import type {
  DoctorDashboardData,
  DoctorPatient,
  ConsultationPayload,
} from "../types/doctor.types";

const BASE = "doctor/";

export const doctorService = {
  dashboard: () =>
    apiRequest<DoctorDashboardData>(`${BASE}dashboard/`),

  searchPatients: (search: string) =>
    apiRequest<DoctorPatient[]>(
      `${BASE}patients/?search=${encodeURIComponent(search)}`
    ),

  getPatient: (id: string) =>
    apiRequest<DoctorPatient>(`${BASE}patients/${id}/`),

  saveConsultation: (payload: ConsultationPayload) =>
    apiRequest(`${BASE}consultations/`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  getConsultation: (appointmentId: string) =>
    apiRequest(
      `${BASE}consultations/?appointment_id=${encodeURIComponent(appointmentId)}`
    ),
};