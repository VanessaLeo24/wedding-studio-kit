import type { WeddingPackage } from "@/types/wedding";
import { isValidPrice } from "./pricing";

export interface ValidationResult {
  errors: string[];
  warnings: string[];
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validatePackages(packages: readonly WeddingPackage[]): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  if (packages.length === 0) {
    warnings.push("No wedding packages configured.");
  }

  for (const [index, item] of packages.entries()) {
    const id = item.id.trim();
    const context = `Package #${index + 1} (${id || "unknown"})`;

    // Validate package identity
    if (!id) {
      errors.push(`${context}: ID is required.`);
    } else if (seenIds.has(id)) {
      errors.push(`${context}: Duplicate ID "${id}".`);
    }

    seenIds.add(id);

    // Validate public URL
    if (!SLUG_PATTERN.test(item.slug)) {
      errors.push(`${context}: Invalid slug.`);
    }

    if (seenSlugs.has(item.slug)) {
      errors.push(`${context}: Duplicate slug "${item.slug}"`);
    }

    seenSlugs.add(item.slug);

    // Validate package information
    if (!item.name.trim()) {
      errors.push(`${context}: Name is required`);
    }

    if (!Number.isInteger(item.guestCapacity) || item.guestCapacity <= 0) {
      errors.push(`${context}: Guest capacity must be a positive integer.`);
    }

    if (!Number.isFinite(item.durationHours) || item.durationHours <= 0) {
      errors.push(`${context}: Duration must be positive and finite.`);
    }

    if (item.features.length === 0) {
      errors.push(`${context}: At least one feature is required.`);
    }

    if (item.features.some((feature) => !feature.trim())) {
      errors.push(`${context}: Features cannot contain empty text.`);
    }

    // Validate public pricing
    if (item.pricing.mode !== "hidden" && !isValidPrice(item.pricing.amount)) {
      errors.push(`${context}: Invalid package price.`);
    }
  }

  return { errors, warnings };
}
