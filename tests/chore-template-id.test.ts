import { describe, expect, it } from "vitest";

import { choreTemplateId } from "../src/tools/chores.js";

describe("choreTemplateId", () => {
  it("strips a date-only occurrence suffix", () => {
    expect(choreTemplateId("100876031-2026-08-25")).toBe("100876031");
  });

  it("strips a date + time-of-day occurrence suffix", () => {
    // Regression: the old slice(0, -3) returned "100876031-2026" here.
    expect(choreTemplateId("100876031-2026-08-25-0600")).toBe("100876031");
  });

  it("leaves a bare template ID unchanged", () => {
    expect(choreTemplateId("100876031")).toBe("100876031");
  });

  it("keeps hyphens that belong to the template ID itself", () => {
    expect(choreTemplateId("abc-def-2026-08-25")).toBe("abc-def");
    expect(choreTemplateId("abc-def-2026-08-25-1830")).toBe("abc-def");
  });
});
