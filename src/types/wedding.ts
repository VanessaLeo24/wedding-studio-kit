export type PackagePricing =
  | {
      mode: "fixed";
      amount: number;
    }
  | {
      mode: "starting-from";
      amount: number;
    }
  | {
      mode: "hidden";
    };

export interface WeddingPackage {
  id: string;
  slug: string;
  name: string;
  description: string;
  guestCapacity: number;
  durationHours: number;
  features: string[];
  pricing: PackagePricing;
  featured: boolean;
}
