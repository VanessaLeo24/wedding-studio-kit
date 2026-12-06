import { SectionHeading } from "@/components/ui/section-heading";
import { PackageGrid } from "@/components/packages/package-grid";
import { weddingPackages } from "@/data/packages";
import { Container } from "@/components/layout/container";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wedding Packages",
  description: "Explore our wedding packages and find a celebration that suits your vision.",
};

export default function PackagesPage() {
  return (
    <main className="py-(--section-spacing)">
      <Container>
        <SectionHeading id="packages-heading" eyebrow="Celebrate your way" title="Find your perfect celebration." description="Explore our wedding packages, thoughtfully designed for different celebrations." />

        <section aria-labelledby="packages-heading">
          <PackageGrid packages={weddingPackages} />
        </section>
      </Container>
    </main>
  );
}
