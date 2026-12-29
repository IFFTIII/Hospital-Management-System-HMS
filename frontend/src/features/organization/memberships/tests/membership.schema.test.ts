import { describe, expect, it } from "vitest";
import { validateMembership } from "../schemas/membership.schema";

describe("validateMembership", () => {
  it("requires positive integer user and department IDs", () => {
    expect(validateMembership({ user_id: 0, department_id: -1, is_primary: false })).toEqual([
      "Select a valid user.",
      "Select a valid department.",
    ]);
  });
});
