import Image from "next/image";

import { siteConfig } from "@/config/site";
import { Container } from "../layout/container";
import { ButtonLink } from "../ui/button-link";

export function Hero() {
  const { hero } = siteConfig;

  return (
    <section aria-labelledby="hero-heading">
      <Container
        className="
          grid items-center gap-10
          py-[var(--section-spacing)]
          lg:grid-cols-2 lg:gap-16
        "
      >
        <div>
          <p
            className="
              mb-6 text-xs uppercase
              tracking-[0.2em] text-brand-muted
            "
          >
            {hero.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="
              font-display font-medium
              text-[clamp(3.25rem,6vw,6rem)]
              leading-[0.98]
            "
          >
            {hero.heading} <span className="mt-2 block italic">{hero.headingAccent}</span>
          </h1>

          <p
            className="
              mt-6 max-w-md
              text-base text-brand-muted
              md:text-lg
            "
          >
            {siteConfig.tagline}
          </p>

          <div className="mt-8">
            <ButtonLink href="#packages">
              Explore our packages
              <span aria-hidden="true">↗</span>
            </ButtonLink>
          </div>
        </div>

        <div
          className="
            relative aspect-4/5
            overflow-hidden bg-brand-surface
          "
        >
          {hero.image ? (
            <Image src={hero.image} alt={hero.imageAlt} fill sizes="(min-width: 1024px) 50vw, 1000vw" className="object-cover" loading="eager" fetchPriority="high" />
          ) : (
            <div
              aria-hidden="true"
              className="
                absolute inset-0 flex
                items-center justify-center p-8
              "
            >
              <span
                className="
                  font-display text-4xl italic
                  text-brand-muted
                "
              >
                Vow & Bloom
              </span>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
