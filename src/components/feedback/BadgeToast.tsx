import { AnimatePresence, motion } from "framer-motion";
import { Award } from "lucide-react";

interface BadgeToastProps {
  show: boolean;
  title: string;
  subtitle?: string;
}

/**
 * Brief "badge unlocked" pop that the parent renders for ~1.4s after a step is completed.
 */
export function BadgeToast({ show, title, subtitle }: BadgeToastProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: -40, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -20, opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 240, damping: 18 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 glass rounded-2xl pl-3 pr-5 py-3 flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl shimmer-bg animate-shimmer flex items-center justify-center shadow-lg shadow-brand-pink/30">
            <Award className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-violet">
              Badge unlocked
            </div>
            <div className="text-sm font-bold text-ink-900">{title}</div>
            {subtitle && (
              <div className="text-xs text-ink-500">{subtitle}</div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
