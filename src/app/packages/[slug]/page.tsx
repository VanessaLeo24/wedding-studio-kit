import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button-link";

import { weddingPackages } from "@/data/packages";
import { getPricingLabel } from "@/lib/pricing";

interface PackagePageProps {
  params: Promise<{ slug: string }>;
}

function findPackage(slug: string) {
  return weddingPackages.find((item) => item.slug === slug);
}

export function generateStaticParams() {
  return weddingPackages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PackagePageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = findPackage(slug);

  if (!item) {
    notFound();
  }

  return {
    title: item.name,
    description: item.description,
  };
}

export default async function PackageDetailPage({ params }: PackagePageProps) {
  const { slug } = await params;
  const item = findPackage(slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="py-(--section-spacing)">
      <Container>
        <ButtonLink href="/packages" variant="outline">
          ← All packages
        </ButtonLink>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-4 text-xs uppercase tracking-widest text-brand-muted">{item.featured ? "Featured collection" : "Wedding collection"}</p>

            <h1 className="font-display text-5xl leading-tight md:text-6xl">{item.name}</h1>

            <p className="mt-6 text-brand-muted">{item.description}</p>

            <p lang="id" className="mt-8 text-2xl font-medium text-brand-primary">
              {getPricingLabel(item.pricing)}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-brand-border py-6">
              <div>
                <dt className="text-sm text-brand-muted">Guest capacity</dt>
                <dd className="mt-1 font-display text-3xl">{item.guestCapacity}</dd>
              </div>

              <div>
                <dt className="text-sm text-brand-muted">Duration</dt>
                <dd className="mt-1 font-display text-3xl">{item.durationHours} hours</dd>
              </div>
            </dl>
          </div>

          <section aria-labelledby="included-heading" className="bg-brand-surface p-8">
            <h2 id="included-heading" className="font-display text-3xl">
              What&apos;s included
            </h2>

            <ul className="mt-6 space-y-4">
              {item.features.map((feature, index) => (
                <li key={`${feature}-${index}`} className="flex gap-3 border-b border-brand-border pb-4">
                  <span aria-hidden="true" className="text-brand-primary">
                    ✓
                  </span>

                  {feature}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </Container>
    </main>
  );
}
