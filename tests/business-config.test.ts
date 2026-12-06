import { describe, expect, it } from "vitest";
import { weddingPackages } from "@/data/packages";
import { validatePackages } from "@/lib/validate-packages";

describe("Production business configuration", () => {
  it("has no invalid wedding packages", () => {
    const { errors, warnings } = validatePackages(weddingPackages);

    for (const warning of warnings) {
      console.warn(`[Configuration Warning] ${warning}`);
    }

    expect(errors, errors.join("\n")).toEqual([]);
  });
});
