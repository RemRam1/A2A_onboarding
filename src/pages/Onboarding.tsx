import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { OnboardingShell } from "@/components/shell/OnboardingShell";
import { StepWelcome } from "@/components/steps/StepWelcome";
import { StepAccount } from "@/components/steps/StepAccount";
import { StepIdentity } from "@/components/steps/StepIdentity";
import { StepCompanyMeta } from "@/components/steps/StepCompanyMeta";
import { StepDescription } from "@/components/steps/StepDescription";
import { StepOffering } from "@/components/steps/StepOffering";
import { StepNeed } from "@/components/steps/StepNeed";
import { StepReview } from "@/components/steps/StepReview";
import { StepSuccess } from "@/components/steps/StepSuccess";
import { BadgeToast } from "@/components/feedback/BadgeToast";
import { fireSmallConfetti } from "@/components/feedback/ConfettiBurst";
import { useOnboarding } from "@/store/onboardingStore";

const BADGES: Record<number, { title: string; subtitle: string }> = {
  1: { title: "Seat claimed", subtitle: "Step 1 cleared" },
  2: { title: "Introduced", subtitle: "Step 2 cleared" },
  3: { title: "On the map", subtitle: "Step 3 cleared" },
  4: { title: "Pitch perfect", subtitle: "Step 4 cleared" },
  5: { title: "Offer locked in", subtitle: "Step 5 cleared" },
  6: { title: "Wishlist filed", subtitle: "Step 6 cleared" },
  7: { title: "Card ready", subtitle: "Step 7 cleared" },
};

export default function Onboarding() {
  const step = useOnboarding((s) => s.step);
  const prevStep = useRef(step);
  const [badge, setBadge] = useState<{ title: string; subtitle: string } | null>(
    null
  );

  // Show badge toast + small confetti when advancing.
  useEffect(() => {
    if (step > prevStep.current) {
      const meta = BADGES[step];
      if (meta) {
        setBadge(meta);
        fireSmallConfetti();
        const t = setTimeout(() => setBadge(null), 1700);
        return () => clearTimeout(t);
      }
    }
    prevStep.current = step;
  }, [step]);

  // Update prev tracker after the badge effect has read it.
  useEffect(() => {
    prevStep.current = step;
  }, [step]);

  const renderStep = () => {
    switch (step) {
      case 0:
        return <StepWelcome key="0" />;
      case 1:
        return <StepAccount key="1" />;
      case 2:
        return <StepIdentity key="2" />;
      case 3:
        return <StepCompanyMeta key="3" />;
      case 4:
        return <StepDescription key="4" />;
      case 5:
        return <StepOffering key="5" />;
      case 6:
        return <StepNeed key="6" />;
      case 7:
        return <StepReview key="7" />;
      case 8:
        return <StepSuccess key="8" />;
      default:
        return <StepWelcome key="fallback" />;
    }
  };

  return (
    <OnboardingShell>
      <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>
      <BadgeToast
        show={!!badge}
        title={badge?.title || ""}
        subtitle={badge?.subtitle}
      />
    </OnboardingShell>
  );
}
