import type { DepartmentMembershipInput } from "../types/membership.types";

export function validateMembership(input: DepartmentMembershipInput): string[] {
  const errors: string[] = [];
  if (!Number.isInteger(input.user_id) || input.user_id <= 0) errors.push("Select a valid user.");
  if (!Number.isInteger(input.department_id) || input.department_id <= 0) errors.push("Select a valid department.");
  return errors;
}
