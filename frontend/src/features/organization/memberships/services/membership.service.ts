import { apiRequest } from "@/lib/api/api-client";
import type { DepartmentMembership, DepartmentMembershipInput } from "../types/membership.types";

const BASE_PATH = "/organization/memberships/";

export function listMemberships(): Promise<DepartmentMembership[]> {
  return apiRequest<DepartmentMembership[]>(BASE_PATH);
}

export function createMembership(input: DepartmentMembershipInput): Promise<DepartmentMembership> {
  return apiRequest<DepartmentMembership>(BASE_PATH, { method: "POST", body: JSON.stringify(input) });
}

export function deactivateMembership(id: number): Promise<void> {
  return apiRequest<void>(`${BASE_PATH}${id}/deactivate/`, { method: "POST" });
}
