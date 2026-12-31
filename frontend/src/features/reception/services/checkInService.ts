import { apiRequest } from "@/lib/api/client";
import type { QueueEntry } from "../types/queue.types";

export const checkInService = {
  search: (query: string) => apiRequest<QueueEntry[]>(`reception/check-in/?search=${encodeURIComponent(query)}`),
  checkIn: (appointmentId: string) =>
    apiRequest<QueueEntry>(`reception/check-in/${appointmentId}/`, { method: "POST" }),
};
