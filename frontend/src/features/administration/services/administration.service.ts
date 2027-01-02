
export type AdministrationFeature =
  | "users"
  | "roles"
  | "permissions"
  | "audit-logs";

export class AdministrationContractError extends Error {
  public readonly feature: AdministrationFeature;

  constructor(feature: AdministrationFeature) {
    const featureLabels: Record<AdministrationFeature, string> = {
      users: "users",
      roles: "roles",
      permissions: "permissions",
      "audit-logs": "audit logs",
    };

    super(
      `The current backend API contract does not expose ${featureLabels[feature]} endpoints.`,
    );

    this.name = "AdministrationContractError";
    this.feature = feature;

    Object.setPrototypeOf(this, AdministrationContractError.prototype);
  }
}
