import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";

import { PackageGrid } from "@/components/packages/package-grid";
import { PackageComparison } from "@/components/packages/package-comparison";

import { weddingPackages } from "@/data/packages";
import { getPricingLabel } from "@/lib/pricing";

import { MIN_COMPARISON_PACKAGES } from "@/lib/package-comparison";

import type { ComparisonPackage } from "@/types/content";

export const metadata: Metadata = {
  title: "Wedding Packages",
  description: "Explore our wedding packages and find a celebration that suits your vision.",
};

export default function PackagesPage() {
  const comparisonPackages: ComparisonPackage[] = weddingPackages.map((item) => ({
    id: item.id,
    slug: item.slug,
    name: item.name,
    priceLabel: getPricingLabel(item.pricing),
    guestCapacity: item.guestCapacity,
    durationHours: item.durationHours,
    features: item.features,
  }));

  const canShowComparison = comparisonPackages.length >= MIN_COMPARISON_PACKAGES;

  return (
    <main className="py-[var(--section-spacing)]">
      <Container>
        <SectionHeading id="packages-heading" eyebrow="Celebrate your way" title="Find your perfect celebration." description="Explore our wedding packages, thoughtfully designed for different celebrations." />

        {canShowComparison && (
          <div className="mb-10 text-center">
            <ButtonLink href="#compare" variant="outline">
              Compare packages
            </ButtonLink>
          </div>
        )}

        <section aria-labelledby="packages-heading">
          <PackageGrid packages={weddingPackages} />
        </section>

        {canShowComparison && (
          <section
            id="compare"
            aria-labelledby="comparison-heading"
            className="
              mt-[var(--section-spacing)]
              scroll-mt-8
              border-t border-brand-border
              pt-[var(--section-spacing)]
            "
          >
            <SectionHeading id="comparison-heading" eyebrow="Find your perfect match" title="Compare our packages." description="Select two or three packages to discover which collection best suits your wedding vision." />

            <PackageComparison packages={comparisonPackages} />
          </section>
        )}
      </Container>
    </main>
  );
}
