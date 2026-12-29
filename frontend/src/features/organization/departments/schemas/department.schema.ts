import type { DepartmentInput } from "../types/department.types";

export type DepartmentFieldErrors = Partial<Record<keyof DepartmentInput, string>>;

export function validateDepartment(input: DepartmentInput): DepartmentFieldErrors {
  const errors: DepartmentFieldErrors = {};
  if (!input.name.trim()) errors.name = "Department name is required.";
  else if (input.name.trim().length > 150) errors.name = "Name must be 150 characters or fewer.";
  if (!input.code.trim()) errors.code = "Department code is required.";
  else if (input.code.trim().length > 30) errors.code = "Code must be 30 characters or fewer.";
  else if (!/^[-a-zA-Z0-9_]+$/.test(input.code.trim())) errors.code = "Use letters, numbers, hyphens or underscores only.";
  return errors;
}
