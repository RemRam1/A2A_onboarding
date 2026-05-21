import { ReactNode } from "react";
import { AuroraBackground } from "./AuroraBackground";
import { ProgressOrb } from "./ProgressOrb";
import { MascotBubble } from "./MascotBubble";
import { useOnboarding, TOTAL_STEPS } from "@/store/onboardingStore";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface OnboardingShellProps {
  children: ReactNode;
}

export function OnboardingShell({ children }: OnboardingShellProps) {
  const step = useOnboarding((s) => s.step);
  // Welcome (0) is "outside" the form; success is the final celebration.
  const formSteps = TOTAL_STEPS - 2; // exclude welcome & success
  const idxInForm = Math.max(0, Math.min(step - 1, formSteps));
  const progress = step === 0 ? 0 : step >= TOTAL_STEPS - 1 ? 1 : idxInForm / formSteps;

  return (
    <div className="relative min-h-screen">
      <AuroraBackground />

      {/* Top bar */}
      <header className="fixed top-0 inset-x-0 z-30">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2"
          >
            <div className="w-9 h-9 rounded-2xl shimmer-bg animate-shimmer flex items-center justify-center shadow-lg shadow-brand-violet/30">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold tracking-tight text-ink-900">Rezollo</div>
              <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink-400">
                Onboarding
              </div>
            </div>
          </motion.div>
          <ProgressOrb progress={progress} step={step} total={TOTAL_STEPS} />
        </div>
      </header>

      <main className="relative z-10 pt-24 pb-32 sm:pb-40 px-5 sm:px-8">
        <div className="max-w-2xl mx-auto">{children}</div>
      </main>

      {step !== TOTAL_STEPS - 1 && <MascotBubble step={step} />}
    </div>
  );
}
