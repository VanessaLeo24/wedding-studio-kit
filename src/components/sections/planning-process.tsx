import { Container } from "../layout/container";
import { SectionHeading } from "../ui/section-heading";
import { planningSteps } from "@/data/services";

export function PlanningProcess() {
  if (planningSteps.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="process-heading" className="py-(--section-spacing)">
      <Container>
        <SectionHeading id="process-heading" eyebrow="The journey" title="From hello to happily ever after." description="A thoughtful process designed to make planning your wedding feel more personal and organized." />

        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {planningSteps.map((step, index) => (
            <li key={step.id} className="text-center">
              <div aria-hidden="true" className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full border border-brand-accent font-display text-2xl text-brand-primary">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="font-display text-3xl">{step.title}</h3>

              <p className="mt-3 text-sm leading-relaxed text-brand-muted">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
