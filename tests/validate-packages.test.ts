import { describe, expect, it } from "vitest";
import type { WeddingPackage } from "@/types/wedding";
import { validatePackages } from "@/lib/validate-packages";

function makePackage(overrides: Partial<WeddingPackage> = {}): WeddingPackage {
  return {
    id: "pkg-test",
    slug: "test-wedding",
    name: "Test Wedding",
    description: "A test wedding package.",
    guestCapacity: 100,
    durationHours: 4,
    features: ["Wedding coordination"],
    pricing: {
      mode: "fixed",
      amount: 15000000,
    },
    featured: false,
    ...overrides,
  };
}

describe("validatePackages", () => {
  it("accepts a valid package", () => {
    const result = validatePackages([makePackage()]);

    expect(result.errors).toEqual([]);
    expect(result.warnings).toEqual([]);
  });

  const invalidCases: [string, Partial<WeddingPackage>, string][] = [
    ["empty name", { name: "" }, "Name is required"],
    ["blank name", { name: "  " }, "Name is required"],
    ["empty ID", { id: "" }, "ID is required"],
    ["negative guests", { guestCapacity: -100 }, "Guest capacity"],
    ["zero guests", { guestCapacity: 0 }, "Guest capacity"],
    ["fractional guests", { guestCapacity: 10.5 }, "Guest capacity"],
    ["zero duration", { durationHours: 0 }, "Duration"],
    ["infinite duration", { durationHours: Infinity }, "Duration"],
    ["empty features", { features: [] }, "At least one feature"],
    ["blank feature", { features: [" "] }, "empty text"],
    ["invalid slug", { slug: "Test Wedding" }, "Invalid slug"],
    ["negative price", { pricing: { mode: "fixed", amount: -1000 } }, "Invalid package price"],
    ["NaN price", { pricing: { mode: "starting-from", amount: NaN } }, "Invalid package price"],
  ];

  it.each(invalidCases)("rejects %s", (_name, overrides, message) => {
    const result = validatePackages([makePackage(overrides)]);

    expect(result.errors).toContainEqual(expect.stringContaining(message));
  });

  it("rejects duplicate IDs", () => {
    const result = validatePackages([makePackage(), makePackage({ slug: "another-wedding" })]);

    expect(result.errors).toContainEqual(expect.stringContaining("Duplicate ID"));
  });

  it("rejects duplicate slugs", () => {
    const result = validatePackages([makePackage(), makePackage({ id: "pkg-002" })]);

    expect(result.errors).toContainEqual(expect.stringContaining("Duplicate slug"));
  });

  it("allows hidden pricing", () => {
    const result = validatePackages([makePackage({ pricing: { mode: "hidden" } })]);

    expect(result.errors).toEqual([]);
  });

  it("allows no featured packages", () => {
    const result = validatePackages([makePackage({ featured: false })]);

    expect(result.errors).toEqual([]);
  });

  it("allows multiple featured packages", () => {
    const result = validatePackages([
      makePackage({ featured: true }),
      makePackage({
        id: "pkg-002",
        slug: "second-wedding",
        featured: true,
      }),
    ]);

    expect(result.errors).toEqual([]);
  });

  it("warns when packages are empty", () => {
    const result = validatePackages([]);

    expect(result.errors).toEqual([]);
    expect(result.warnings).toHaveLength(1);
  });

  it("reports multiple configuration errors", () => {
    const result = validatePackages([
      makePackage({
        name: "",
        guestCapacity: -100,
        durationHours: 0,
      }),
    ]);

    expect(result.errors).toHaveLength(3);
  });
});
