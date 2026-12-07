export const MIN_COMPARISON_PACKAGES = 2;
export const MAX_COMPARISON_PACKAGES = 3;

export function togglePackageSelection(selectedIds: readonly string[], packageId: string): string[] {
  if (selectedIds.includes(packageId)) {
    return selectedIds.filter((id) => id !== packageId);
  }

  if (selectedIds.length >= MAX_COMPARISON_PACKAGES) {
    return [...selectedIds];
  }

  return [...selectedIds, packageId];
}
