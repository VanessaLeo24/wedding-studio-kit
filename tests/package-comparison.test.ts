import { describe, expect, it } from "vitest";

import { MAX_COMPARISON_PACKAGES, togglePackageSelection } from "@/lib/package-comparison";

describe("togglePackageSelection", () => {
  it("adds an unselected package", () => {
    const result = togglePackageSelection([], "pkg-001");

    expect(result).toEqual(["pkg-001"]);
  });

  it("adds a second package", () => {
    const result = togglePackageSelection(["pkg-001"], "pkg-002");

    expect(result).toEqual(["pkg-001", "pkg-002"]);
  });

  it("removes an already selected package", () => {
    const result = togglePackageSelection(["pkg-001", "pkg-002"], "pkg-001");

    expect(result).toEqual(["pkg-002"]);
  });

  it("prevents more than three selected packages", () => {
    const selected = ["pkg-001", "pkg-002", "pkg-003"];

    const result = togglePackageSelection(selected, "pkg-004");

    expect(result).toEqual(selected);

    expect(result).toHaveLength(MAX_COMPARISON_PACKAGES);
  });

  it("allows deselection when the limit is reached", () => {
    const result = togglePackageSelection(["pkg-001", "pkg-002", "pkg-003"], "pkg-002");

    expect(result).toEqual(["pkg-001", "pkg-003"]);
  });

  it("allows another package after deselection", () => {
    const selected = togglePackageSelection(["pkg-001", "pkg-002", "pkg-003"], "pkg-002");

    const result = togglePackageSelection(selected, "pkg-004");

    expect(result).toEqual(["pkg-001", "pkg-003", "pkg-004"]);
  });

  it("does not mutate the original array", () => {
    const selected = ["pkg-001"];

    const result = togglePackageSelection(selected, "pkg-002");

    expect(selected).toEqual(["pkg-001"]);
    expect(result).not.toBe(selected);
  });
});
