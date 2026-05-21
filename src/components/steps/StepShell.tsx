import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepShellProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children: ReactNode;
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  loading?: boolean;
  hideFooter?: boolean;
  customNext?: ReactNode;
  className?: string;
}

/**
 * Visual frame for each step: animated entrance, eyebrow + headline,
 * content slot, sticky footer with Back / Next buttons.
 */
export function StepShell({
  eyebrow,
  title,
  subtitle,
  children,
  onBack,
  onNext,
  nextLabel = "Continue",
  nextDisabled,
  loading,
  hideFooter,
  customNext,
  className,
}: StepShellProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0, x: 24, scale: 0.985 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: -16, scale: 0.985 }}
        transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
        className={cn("space-y-6", className)}
      >
        <div className="text-center sm:text-left space-y-2">
          {eyebrow && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/60 border border-white/70 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-violet">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-violet animate-pulseGlow" />
              {eyebrow}
            </div>
          )}
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink-900 leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-base text-ink-500 max-w-xl">{subtitle}</p>
          )}
        </div>

        <div className="glass rounded-[28px] p-6 sm:p-8 relative">{children}</div>

        {!hideFooter && (
          <div className="flex items-center gap-3">
            {onBack && (
              <Button variant="outline" onClick={onBack} size="lg">
                <ChevronLeft className="w-4 h-4" /> Back
              </Button>
            )}
            {customNext ? (
              customNext
            ) : (
              <Button
                size="lg"
                onClick={onNext}
                disabled={nextDisabled || loading}
                className="flex-1"
              >
                {loading ? "Saving…" : nextLabel}
                {!loading && <ChevronRight className="w-4 h-4" />}
              </Button>
            )}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
