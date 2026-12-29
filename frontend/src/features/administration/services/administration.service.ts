export class AdministrationContractError extends Error {
  constructor(feature: "users" | "roles" | "audit-logs") {
    super(`The current backend API contract does not expose ${feature} endpoints.`);
    this.name = "AdministrationContractError";
  }
}
