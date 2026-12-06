import { Navbar } from "@/components/layout/navbar";
import { Container } from "@/components/layout/container";
import { Hero } from "@/components/sections/hero";

import { siteConfig } from "@/config/site";
import { weddingPackages } from "@/data/packages";
import { getPricingLabel } from "@/lib/pricing";

export default function HomePage() {
  return (
    <>
      {siteConfig.isDemo && (
        <p
          className="
            bg-brand-primary px-4 py-2
            text-center text-xs
            text-brand-on-primary
          "
        >
          Concept website — demonstration only
        </p>
      )}

      <Navbar />

      <main>
        <Hero />

        <section
          id="packages"
          aria-labelledby="packages-heading"
          className="
            bg-brand-surface
            py-[var(--section-spacing)]
          "
        >
          <Container>
            <header className="mb-12 text-center">
              <p
                className="
                  mb-4 text-xs uppercase
                  tracking-[0.2em] text-brand-muted
                "
              >
                Celebrate your way
              </p>

              <h2
                id="packages-heading"
                className="
                  font-display text-4xl
                  font-medium md:text-5xl
                "
              >
                Beautiful beginnings.
              </h2>

              <p className="mt-4 text-brand-muted">Discover our wedding packages.</p>
            </header>

            {weddingPackages.length === 0 ? (
              <div className="py-12 text-center">
                <h3 className="font-display text-3xl">Every wedding is unique.</h3>

                <p className="mt-3 text-brand-muted">Our wedding packages are tailored to your needs.</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-3">
                {weddingPackages.map((item) => (
                  <article
                    key={item.id}
                    className="
                      border border-brand-border
                      bg-brand-background p-6 lg:p-8
                    "
                  >
                    <p
                      className="
                        mb-4 min-h-5 text-xs uppercase
                        tracking-widest text-brand-muted
                      "
                    >
                      {item.featured ? "Featured package" : ""}
                    </p>

                    <h3 className="font-display text-3xl">{item.name}</h3>

                    <p className="mt-3 text-sm text-brand-muted">{item.description}</p>

                    <p
                      lang="id"
                      className="
                        my-6 text-lg font-medium
                        text-brand-primary
                      "
                    >
                      {getPricingLabel(item.pricing)}
                    </p>

                    <div className="space-y-1 border-y border-brand-border py-4 text-sm">
                      <p>Up to {item.guestCapacity} guests</p>
                      <p>{item.durationHours} hours</p>
                    </div>

                    <ul className="mt-6 space-y-3 text-sm">
                      {item.features.map((feature, index) => (
                        <li key={`${feature}-${index}`} className="flex gap-3">
                          <span aria-hidden="true" className="text-brand-primary">
                            ✓
                          </span>

                          {feature}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            )}
          </Container>
        </section>
      </main>
    </>
  );
}
