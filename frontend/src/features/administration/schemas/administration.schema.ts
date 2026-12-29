export interface ValidationResult<T> {
  valid: boolean;
  value?: T;
  errors: Partial<Record<keyof T, string>>;
}

/**
 * Administration schemas are intentionally not invented: user and role
 * request fields are absent from the current OpenAPI contract.
 */
export const administrationContractStatus = {
  users: "missing",
  roles: "missing",
  auditLogs: "missing",
} as const;
