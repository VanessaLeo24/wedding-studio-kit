import { siteConfig } from "@/config/site";
import type { PackagePricing } from "@/types/wedding";

const currencyFormatter = new Intl.NumberFormat(siteConfig.locale, {
  style: "currency",
  currency: siteConfig.currency,
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Package price must be a positive number.");
  }

  return currencyFormatter.format(amount);
}

export function getPricingLabel(pricing: PackagePricing): string {
  switch (pricing.mode) {
    case "fixed":
      return formatPrice(pricing.amount);

    case "starting-from":
      return `Mulai dari ${formatPrice(pricing.amount)}`;

    case "hidden":
      return "Hubungi kami";
  }
}
