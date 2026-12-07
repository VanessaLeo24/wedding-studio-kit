"use client";

import { useState } from "react";
import Link from "next/link";

import type { ComparisonPackage } from "@/types/content";

import { MIN_COMPARISON_PACKAGES, MAX_COMPARISON_PACKAGES, togglePackageSelection } from "@/lib/package-comparison";

interface PackageComparisonProps {
  packages: readonly ComparisonPackage[];
}

export function PackageComparison({ packages }: PackageComparisonProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const selectedPackages = packages.filter((item) => selectedIds.includes(item.id));

  const hasReachedLimit = selectedPackages.length >= MAX_COMPARISON_PACKAGES;

  const canCompare = selectedPackages.length >= MIN_COMPARISON_PACKAGES;

  function handleToggle(packageId: string) {
    setSelectedIds((prev) => togglePackageSelection(prev, packageId));
  }

  if (packages.length < MIN_COMPARISON_PACKAGES) {
    return null;
  }

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="mb-5 text-sm font-medium">Select packages to compare</legend>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {packages.map((item) => {
            const isSelected = selectedIds.includes(item.id);

            const isDisabled = !isSelected && hasReachedLimit;

            return (
              <label
                key={item.id}
                className={`flex items-start gap-4 border p-5 transition-colors ${isSelected ? "border-brand-primary bg-brand-surface" : "border-brand-border bg-brand-background"} ${isDisabled ? "cursor-not-allowed opacity-60" : "cursor-pointer hover:border-brand-primary"}`}
              >
                <input type="checkbox" checked={isSelected} disabled={isDisabled} onChange={() => handleToggle(item.id)} className="mt-1 size-5 shrink-0 accent-brand-primary" />

                <div>
                  <span className="block font-display text-2xl">{item.name}</span>

                  <span lang="id" className="mt-1 block text-sm text-brand-muted">
                    {item.priceLabel}
                  </span>
                </div>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-brand-muted">
          {selectedPackages.length}of {MAX_COMPARISON_PACKAGES} packages selected.
          {hasReachedLimit && " Maximum selection reached."}
        </p>

        <button
          type="button"
          disabled={selectedIds.length === 0}
          onClick={() => setSelectedIds([])}
          className="min-h-11 text-sm text-brand-primary
            underline underline-offset-4
            disabled:cursor-not-allowed
            disabled:opacity-50"
        >
          Clear selection
        </button>
      </div>

      {!canCompare ? (
        <div className="border border-brand-border bg-brand-surface px-6 py-12 text-center">
          <h3 className="font-display text-3xl">Find your perfect celebration.</h3>

          <p className="mt-3 text-sm text-brand-muted">Select at least two packages to compare their details.</p>
        </div>
      ) : (
        <>
          <p className="text-xs text-brand-muted lg:hidden">Scroll the table horizontally if needed.</p>

          <div role="region" aria-label="Wedding package comparison" tabIndex={0} className="overflow-x-auto border border-brand-border">
            <table className="w-full min-w-152 border-collapse text-left text-sm">
              <caption className="sr-only">Comparison of selected wedding packages</caption>

              <thead className="bg-brand-surface">
                <tr>
                  <th scope="col" className="p-5">
                    Details
                  </th>

                  {selectedPackages.map((item) => (
                    <th key={item.id} scope="col" className="p-5 font-display text-2xl font-medium">
                      {item.name}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-brand-border">
                <tr>
                  <th scope="row" className="p-5">
                    Price
                  </th>

                  {selectedPackages.map((item) => (
                    <td key={item.id} lang="id" className="p-5 font-medium text-brand-primary">
                      {item.priceLabel}
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-5">
                    Guest capacity
                  </th>

                  {selectedPackages.map((item) => (
                    <td key={item.id} className="p-5">
                      {item.guestCapacity} guests
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-5">
                    Duration
                  </th>

                  {selectedPackages.map((item) => (
                    <td key={item.id} className="p-5">
                      {item.durationHours} hours
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-5 align-top">
                    Included services
                  </th>

                  {selectedPackages.map((item) => (
                    <td key={item.id} className="p-5 align-top">
                      <ul className="space-y-3">
                        {item.features.map((feature, index) => (
                          <li key={`${feature}-${index}`} className="flex gap-2">
                            <span aria-hidden="true" className="text-brand-primary">
                              ✓
                            </span>

                            {feature}
                          </li>
                        ))}
                      </ul>
                    </td>
                  ))}
                </tr>

                <tr>
                  <th scope="row" className="p-5">
                    Explore
                  </th>

                  {selectedPackages.map((item) => (
                    <td key={item.id} className="p-5">
                      <Link href={`/packages/${item.slug}`} className="font-medium text-brand-primary underline underline-offset-4">
                        View {item.name} details
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
