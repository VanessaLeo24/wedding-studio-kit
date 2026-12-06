import { WeddingPackage } from "@/types/wedding";
import { getPricingLabel } from "@/lib/pricing";
import { ButtonLink } from "../ui/button-link";

interface PackageCardProps {
  item: WeddingPackage;
}

export function PackageCard({ item }: PackageCardProps) {
  return (
    <article className="flex h-full flex-col border border-brand-border bg-brand-background p-6 lg:p-8">
      <p className="mb-4 min-h-5 text-xs uppercase tracking-widest text-brand-muted">{item.featured ? "Featured package" : ""}</p>

      <h3 className="font-display text-3xl">{item.name}</h3>

      <p className="mt-3 text-sm text-brand-muted">{item.description}</p>

      <p lang="id" className="my-6 text-lg font-medium text-brand-primary">
        {getPricingLabel(item.pricing)}
      </p>

      <div className="space-y-1 border-y border-brand-border py-4 text-sm">
        <p>Up to {item.guestCapacity} guests</p>
        <p>{item.durationHours} hours</p>
      </div>

      <ul className="my-6 space-y-3 text-sm">
        {item.features.map((feature, index) => (
          <li key={`${feature}-${index}`} className="flex gap-3">
            <span aria-hidden="true" className="text-brand-primary">
              ✓
            </span>

            {feature}
          </li>
        ))}
      </ul>

      <ButtonLink href={`/packages/${item.slug}`} variant="outline" className="mt-auto w-full">
        View {item.name} details
      </ButtonLink>
    </article>
  );
}
