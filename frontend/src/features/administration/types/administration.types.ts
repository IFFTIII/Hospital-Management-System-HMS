
export type FeatureAvailabilityStatus =
  | "available"
  | "unavailable"
  | "partial";

export interface AdministrationFeatureAvailability {
  users: FeatureAvailabilityStatus;
  roles: FeatureAvailabilityStatus;
  permissions: FeatureAvailabilityStatus;
  auditLogs: FeatureAvailabilityStatus;
}

export type AdministrationEndpointStatus =
  | "checking"
  | "available"
  | "missing"
  | "partial"
  | "unauthorized"
  | "error";

export interface AdministrationEndpointStatuses {
  users: AdministrationEndpointStatus;
  roles: AdministrationEndpointStatus;
  permissions: AdministrationEndpointStatus;
  auditLogs: AdministrationEndpointStatus;
}

export interface AdministrationEndpointMessages {
  users?: string;
  roles?: string;
  permissions?: string;
  auditLogs?: string;
}

export interface AdministrationAvailabilityResult {
  users: FeatureAvailabilityStatus;
  roles: FeatureAvailabilityStatus;
  permissions: FeatureAvailabilityStatus;
  auditLogs: FeatureAvailabilityStatus;

  availability: AdministrationFeatureAvailability;
  contractStatus: AdministrationEndpointStatuses;
  messages: AdministrationEndpointMessages;

  overallStatus: FeatureAvailabilityStatus;
  allAvailable: boolean;
  anyAvailable: boolean;
  isChecking: boolean;

  availableCount: number;
  unavailableCount: number;
  totalCount: number;

  refresh: () => Promise<void>;
}
