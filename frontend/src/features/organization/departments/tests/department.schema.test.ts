import { describe, expect, it } from "vitest";
import { validateDepartment } from "../schemas/department.schema";

describe("validateDepartment", () => {
  it("accepts valid department fields", () => {
    expect(validateDepartment({ name: "Cardiology", code: "CARD", description: "" })).toEqual({});
  });

  it("rejects missing name and invalid code", () => {
    expect(validateDepartment({ name: " ", code: "CARD 1", description: "" })).toEqual({
      name: "Department name is required.",
      code: "Use letters, numbers, hyphens or underscores only.",
    });
  });
});
