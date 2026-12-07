export interface WeddingService {
  id: string;
  title: string;
  description: string;
}

export interface PlanningStep {
  id: string;
  title: string;
  description: string;
}

export interface ComparisonPackage {
  id: string;
  slug: string;
  name: string;
  priceLabel: string;
  guestCapacity: number;
  durationHours: number;
  features: readonly string[];
}
