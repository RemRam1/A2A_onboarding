// Source of truth for the dropdowns / tag pools.
// Mirrors src/pages/OnboardExhibitor.tsx in the main project.

export const INDUSTRIES = [
  { value: "AI SaaS", emoji: "🤖" },
  { value: "Analytics", emoji: "📊" },
  { value: "E-commerce", emoji: "🛒" },
  { value: "EdTech", emoji: "🎓" },
  { value: "Energy", emoji: "⚡" },
  { value: "FinTech", emoji: "💸" },
  { value: "GovTech", emoji: "🏛️" },
  { value: "Healthcare", emoji: "🩺" },
  { value: "HoReCa", emoji: "🍽️" },
  { value: "Legal", emoji: "⚖️" },
  { value: "Logistics", emoji: "🚚" },
  { value: "Manufacturing", emoji: "🏭" },
  { value: "Marketing", emoji: "📣" },
  { value: "Productivity", emoji: "🧰" },
  { value: "PropTech", emoji: "🏠" },
  { value: "Retail", emoji: "🛍️" },
  { value: "Travel", emoji: "✈️" },
] as const;

export const COMPANY_SIZES = [
  { value: "solo", label: "Solo / Freelancer", hint: "Just me, moving fast", emoji: "🦊" },
  { value: "small", label: "Small (2–20)", hint: "Tight crew, big dreams", emoji: "🐝" },
  { value: "medium", label: "Medium (21–200)", hint: "Scaling territory", emoji: "🐺" },
  { value: "large", label: "Large (200+)", hint: "Enterprise muscle", emoji: "🐘" },
] as const;

export const OFFERING_TAGS = [
  "Technology",
  "Software",
  "Hardware",
  "Consulting",
  "Marketing Services",
  "Distribution",
  "Manufacturing",
  "Logistics",
  "Finance",
  "Legal",
  "Training",
  "Research",
  "Design",
  "Data",
  "Infrastructure",
] as const;

export const NEED_TAGS = [
  "Technology Partner",
  "Distribution Partner",
  "Marketing Partner",
  "Investment",
  "Supplier",
  "Customer",
  "Integration",
  "Reseller",
  "Agent",
  "Joint Venture",
  "OEM",
  "White Label",
  "Licensing",
] as const;

// Flavour text shown by the mascot per step.
export const MASCOT_LINES: Record<number, string[]> = {
  0: [
    "Hey, I'm Zo. I'll keep you company through this.",
    "Two minutes. Eight tiny questions. Promise.",
  ],
  1: [
    "First, claim your seat. We'll send the badge to this email.",
    "Pick a strong password — partners will see your inbox, not your secrets.",
  ],
  2: ["So… how should I introduce you?", "What's the name on the door?"],
  3: ["Let's place you on the map.", "Industry first, then size, then the small stuff."],
  4: ["One sentence. Make it the one you'd say in an elevator.", "Brag a little. It's allowed here."],
  5: ["What can you bring to the table?", "Pick the tags that feel like you."],
  6: ["Now the wishlist. What are you hunting for?", "Be greedy. The match engine likes specifics."],
  7: ["Here's your card. Looks good?", "One last look before you ship it."],
  8: ["Boom. You're live.", "Go meet some humans."],
};
