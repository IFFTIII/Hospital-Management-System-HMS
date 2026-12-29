import { apiRequest } from "@/lib/api/api-client";
import type { Department, DepartmentInput } from "../types/department.types";

const BASE_PATH = "/organization/departments/";

export function listDepartments(): Promise<Department[]> {
  return apiRequest<Department[]>(BASE_PATH);
}

export function getDepartment(id: number): Promise<Department> {
  return apiRequest<Department>(`${BASE_PATH}${id}/`);
}

export function createDepartment(input: DepartmentInput): Promise<Department> {
  return apiRequest<Department>(BASE_PATH, { method: "POST", body: JSON.stringify(input) });
}

export function updateDepartment(id: number, input: Partial<DepartmentInput>): Promise<Department> {
  return apiRequest<Department>(`${BASE_PATH}${id}/`, { method: "PATCH", body: JSON.stringify(input) });
}

export function deleteDepartment(id: number): Promise<void> {
  return apiRequest<void>(`${BASE_PATH}${id}/`, { method: "DELETE" });
}
