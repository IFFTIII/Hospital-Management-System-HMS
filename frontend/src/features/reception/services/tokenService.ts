import { apiRequest } from "@/lib/api/client";
import type { ConsultationToken } from "../types/token.types";

export const tokenService = {
  list: () => apiRequest<ConsultationToken[]>("reception/tokens/"),
  get: (id: string) => apiRequest<ConsultationToken>(`reception/tokens/${id}/`),
  reprint: (id: string) =>
    apiRequest<{ detail: string }>(`reception/tokens/${id}/reprint/`, { method: "POST" }),
};
