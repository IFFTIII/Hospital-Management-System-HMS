import { apiRequest } from "@/lib/api/api-client";
import type {
  Appointment,
  CreateAppointmentInput,
} from "../types/appointment.types";

export const appointmentService = {
  list: (query = "") =>
    apiRequest<Appointment[]>(`appointments/${query ? `?search=${encodeURIComponent(query)}` : ""}`),
  get: (id: string) => apiRequest<Appointment>(`appointments/${id}/`),
  create: (data: CreateAppointmentInput) =>
    apiRequest<Appointment>("appointments/", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};
