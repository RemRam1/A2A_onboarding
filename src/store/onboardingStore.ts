import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface OfferingItem {
  title: string;
  description?: string;
}

export interface OnboardingState {
  step: number;
  // Step 1
  email: string;
  password: string;
  // Step 2
  name: string;
  company: string;
  // Step 3
  industry: string;
  companySize: string;
  country: string;
  website: string;
  // Step 4
  description: string;
  // Step 5
  offeringSummary: string;
  offeringTags: string[];
  offeringItems: OfferingItem[];
  // Step 6
  needSummary: string;
  needTags: string[];
  needItems: OfferingItem[];

  set: <K extends keyof OnboardingState>(key: K, value: OnboardingState[K]) => void;
  patch: (partial: Partial<OnboardingState>) => void;
  next: () => void;
  prev: () => void;
  goto: (step: number) => void;
  reset: () => void;
}

const initial: Omit<
  OnboardingState,
  "set" | "patch" | "next" | "prev" | "goto" | "reset"
> = {
  step: 0,
  email: "",
  password: "",
  name: "",
  company: "",
  industry: "",
  companySize: "",
  country: "",
  website: "",
  description: "",
  offeringSummary: "",
  offeringTags: [],
  offeringItems: [],
  needSummary: "",
  needTags: [],
  needItems: [],
};

export const TOTAL_STEPS = 9; // 0..8

export const useOnboarding = create<OnboardingState>()(
  persist(
    (set) => ({
      ...initial,
      set: (key, value) => set({ [key]: value } as Partial<OnboardingState>),
      patch: (partial) => set(partial),
      next: () =>
        set((s) => ({ step: Math.min(s.step + 1, TOTAL_STEPS - 1) })),
      prev: () => set((s) => ({ step: Math.max(s.step - 1, 0) })),
      goto: (step) =>
        set({ step: Math.max(0, Math.min(step, TOTAL_STEPS - 1)) }),
      reset: () => set({ ...initial }),
    }),
    {
      name: "rezollo_onboarding_draft",
      partialize: (s) => {
        // Don't persist password.
        const { password: _pw, ...rest } = s;
        return rest as Partial<OnboardingState>;
      },
    }
  )
);
