import { Container } from "@/components/layout/container";
import { Hero } from "@/components/sections/hero";

import { Introduction } from "@/components/sections/introduction";
import { Services } from "@/components/sections/services";
import { PlanningProcess } from "@/components/sections/planning-process";
import { SectionHeading } from "@/components/ui/section-heading";
import { PackageGrid } from "@/components/packages/package-grid";
import { ButtonLink } from "@/components/ui/button-link";

import { weddingPackages } from "@/data/packages";

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <Introduction />
        <Services />
        <PlanningProcess />

        <section
          id="packages"
          aria-labelledby="packages-heading"
          className="
            bg-brand-surface
            py-(--section-spacing)
          "
        >
          <Container>
            <header className="mb-12 text-center">
              <SectionHeading id="packages-heading" eyebrow="Celebrate your way" title="Beautiful beginnings." description="Discover our wedding packages."></SectionHeading>
            </header>

            <PackageGrid packages={weddingPackages} />

            {weddingPackages.length > 0 && (
              <div className="mt-10 text-center">
                <ButtonLink href="/packages" variant="outline">
                  Explore all packages
                </ButtonLink>
              </div>
            )}
          </Container>
        </section>
      </main>
    </>
  );
}
