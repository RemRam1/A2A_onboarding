import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ProgressOrbProps {
  progress: number; // 0..1
  step: number;
  total: number;
}

/**
 * Liquid progress orb. Hue shifts cool -> warm as progress increases.
 */
export function ProgressOrb({ progress, step, total }: ProgressOrbProps) {
  const pct = Math.round(progress * 100);
  const hue = 250 - progress * 230; // 250 (violet) -> 20 (peach)
  return (
    <div className="flex items-center gap-3">
      <div className="hidden sm:flex flex-col items-end">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-400">
          Step
        </span>
        <span className="text-sm font-bold text-ink-800 tabular-nums">
          {Math.min(step, total - 1)} / {total - 1}
        </span>
      </div>
      <div className="relative w-14 h-14">
        <svg viewBox="0 0 60 60" className="w-14 h-14 -rotate-90">
          <circle
            cx="30"
            cy="30"
            r="26"
            stroke="rgba(15,19,48,0.08)"
            strokeWidth="6"
            fill="none"
          />
          <motion.circle
            cx="30"
            cy="30"
            r="26"
            stroke={`hsl(${hue} 90% 60%)`}
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={2 * Math.PI * 26}
            initial={false}
            animate={{
              strokeDashoffset: 2 * Math.PI * 26 * (1 - progress),
            }}
            transition={{ type: "spring", stiffness: 80, damping: 18 }}
          />
        </svg>
        <motion.div
          key={pct}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={cn(
            "absolute inset-0 flex items-center justify-center text-xs font-bold tabular-nums text-ink-800"
          )}
        >
          {pct}%
        </motion.div>
      </div>
    </div>
  );
}
