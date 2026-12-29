import { administrationContractStatus } from "../schemas/administration.schema";

export function useAdministrationAvailability() {
  return {
    users: administrationContractStatus.users === "available",
    roles: administrationContractStatus.roles === "available",
    auditLogs: administrationContractStatus.auditLogs === "available",
  };
}
