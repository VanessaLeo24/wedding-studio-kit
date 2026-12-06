import { Container } from "../layout/container";
import { SectionHeading } from "../ui/section-heading";
import { weddingServices } from "@/data/services";

export function Services() {
  if (weddingServices.length === 0) {
    return null;
  }

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-brand-surface py-[var(--section-spacing)]">
      <Container>
        <SectionHeading id="services-heading" eyebrow="What we do" title="Made for your moments." description="Thoughtfully designed services for every part of your wedding journey." align="left" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {weddingServices.map((service, index) => (
            <article key={service.id} className="border border-brand-border bg-brand-background p-8">
              <p aria-hidden="true" className="mb-8 font-display text-4xl text-brand-muted">
                {String(index + 1).padStart(2, "0")}
              </p>

              <h3 className="font-display text-3xl">{service.title}</h3>

              <p className="mt-4 text-sm leading-relaxed text-brand-muted">{service.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
