
export interface ValidationResult<T> {
  valid: boolean;
  value?: T;
  errors: Partial<Record<keyof T, string>>;
}

/**
 * Backend API availability states.
 */
export type AdministrationContractState =
  | "checking"
  | "available"
  | "missing"
  | "partial"
  | "unauthorized"
  | "error";

/**
 * Availability status for Administration modules.
 */
export interface AdministrationContractStatus {
  users: AdministrationContractState;
  roles: AdministrationContractState;
  permissions: AdministrationContractState;
  auditLogs: AdministrationContractState;
}

/**
 * Initial status while backend endpoints are being checked.
 *
 * Do not mark endpoints as available until an actual API
 * request succeeds.
 */
export const administrationContractStatus: AdministrationContractStatus = {
  users: "checking",
  roles: "checking",
  permissions: "checking",
  auditLogs: "checking",
};

/**
 * Administration API endpoint definitions.
 *
 * These paths match the Django URLs currently provided.
 */
export const administrationApiPaths = {
  users: {
    list: "/administration/users/",
    detail: (id: string) => `/administration/users/${id}/`,
    deactivate: (id: string) =>
      `/administration/users/${id}/deactivate/`,
    reactivate: (id: string) =>
      `/administration/users/${id}/reactivate/`,
  },

  roles: {
    list: "/administration/roles/",
    detail: (id: number) => `/administration/roles/${id}/`,
  },

  permissions: {
    list: "/administration/permissions/",
  },

  auditLogs: {
    list: "/administration/audit-logs/",
    detail: (id: string) => `/administration/audit-logs/${id}/`,
  },
} as const;

/**
 * Administration module identifiers.
 */
export type AdministrationContractKey =
  keyof AdministrationContractStatus;

/**
 * API availability result.
 */
export interface AdministrationEndpointResult {
  key: AdministrationContractKey;
  status: AdministrationContractState;
  message?: string;
  checkedAt?: string;
}

/**
 * Complete availability summary.
 */
export interface AdministrationAvailabilitySummary {
  status: AdministrationContractStatus;
  total: number;
  available: number;
  unavailable: number;
  checking: number;
  hasErrors: boolean;
}

/**
 * Creates a fresh initial availability state.
 */
export function createInitialAdministrationStatus(): AdministrationContractStatus {
  return {
    users: "checking",
    roles: "checking",
    permissions: "checking",
    auditLogs: "checking",
  };
}

/**
 * Determines whether an API status represents a working endpoint.
 */
export function isAdministrationContractAvailable(
  status: AdministrationContractState,
): boolean {
  return status === "available";
}

/**
 * Calculates Administration API availability.
 */
export function getAdministrationAvailabilitySummary(
  status: AdministrationContractStatus,
): AdministrationAvailabilitySummary {
  const values = Object.values(status);

  const available = values.filter(
    (value) => value === "available",
  ).length;

  const checking = values.filter(
    (value) => value === "checking",
  ).length;

  return {
    status,
    total: values.length,
    available,
    unavailable: values.length - available - checking,
    checking,
    hasErrors: values.some(
      (value) =>
        value === "error" || value === "unauthorized",
    ),
  };
}
