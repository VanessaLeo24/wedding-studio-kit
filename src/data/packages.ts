import type { WeddingPackage } from "@/types/wedding";

export const weddingPackages: WeddingPackage[] = [
  {
    id: "pkg-001",
    slug: "intimate",
    name: "Intimate Wedding",
    description: "A meaningful celebration with your closest loved ones.",
    guestCapacity: 100,
    durationHours: 4,
    features: ["Wedding coordination", "Intimate decoration", "Event rundown planning"],
    pricing: {
      mode: "fixed",
      amount: 15000000,
    },
    featured: false,
  },

  {
    id: "pkg-002",
    slug: "signature",
    name: "Signature Wedding",
    description: "A thoughtfully curated wedding experience.",
    guestCapacity: 300,
    durationHours: 8,
    features: ["Full wedding coordination", "Premium decoration", "Vendor coordination", "Wedding documentation"],
    pricing: {
      mode: "starting-from",
      amount: 35000000,
    },
    featured: true,
  },
  {
    id: "pkg-003",
    slug: "grandeur",
    name: "Grandeur Wedding",
    description: "A personalized celebration designed around your vision.",
    guestCapacity: 500,
    durationHours: 12,
    features: ["Full wedding planning", "Custom decoration", "Vendor management", "Wedding documentation"],
    pricing: {
      mode: "hidden",
    },
    featured: false,
  },
];
