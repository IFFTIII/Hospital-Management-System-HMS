import { describe, expect, it } from "vitest";
import { administrationContractStatus } from "../schemas/administration.schema";

describe("administration API contract availability", () => {
  it("does not advertise unsupported administration endpoints as available", () => {
    expect(administrationContractStatus).toEqual({
      users: "missing",
      roles: "missing",
      auditLogs: "missing",
    });
  });
});
