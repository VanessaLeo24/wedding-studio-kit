import type { WeddingPackage } from "@/types/wedding";
import { PackageCard } from "./package-card";

interface PackageGridProps {
  packages: readonly WeddingPackage[];
}

export function PackageGrid({ packages }: PackageGridProps) {
  if (packages.length === 0) {
    return (
      <div className="py-12 text-center">
        <h3 className="font-display text-3xl">Every wedding is unique.</h3>

        <p className="mt-3 text-brand-muted">Our wedding packages are tailored to your needs.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {packages.map((item) => (
        <PackageCard key={item.id} item={item} />
      ))}
    </div>
  );
}
