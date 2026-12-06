import { WeddingService, PlanningStep } from "@/types/content";

export const weddingServices: WeddingService[] = [
  {
    id: "wedding-planning",
    title: "Wedding Planning",
    description: "Thoughtful guidance from your first ideas to the final details of your celebration.",
  },
  {
    id: "event-coordination",
    title: "Event Coordination",
    description: "Seamless coordination to help your wedding day unfold naturally and beautifully.",
  },
  {
    id: "styling-design",
    title: "Styling & Design",
    description: "Personalized concepts and meaningful details that reflect your unique story.",
  },
];

export const planningSteps: PlanningStep[] = [
  {
    id: "discover",
    title: "Discover",
    description: "We get to know your story, vision, and wedding preferences.",
  },
  {
    id: "plan",
    title: "Plan",
    description: "Together, we develop a concept and planning direction.",
  },
  {
    id: "prepare",
    title: "Prepare",
    description: "We coordinate the details and prepare for your celebration.",
  },
  {
    id: "celebrate",
    title: "Celebrate",
    description: "Enjoy your special moments while we coordinate the day.",
  },
];
