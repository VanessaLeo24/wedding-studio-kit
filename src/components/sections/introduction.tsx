import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";

export function Introduction() {
  const { introduction } = siteConfig;

  return (
    <section aria-labelledby="introduction-heading" className="border-y border-brand-border">
      <Container className="py-(--section-spacing)">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-6 text-xs uppercase tracking-[0.2em] text-brand-muted">{introduction.eyebrow}</p>

          <h2 id="introduction-heading" className="font-display text-4xl font-medium leading-tight md:text-6xl">
            {introduction.heading}

            <span className="mt-2 block italic">{introduction.headingAccent}</span>
          </h2>

          <div aria-hidden="true" className="mx-auto my-8 h-px w-12 bg-brand-accent" />

          <p className="mx-auto max-w-xl leading-relaxed text-brand-muted">{introduction.description}</p>
        </div>
      </Container>
    </section>
  );
}
