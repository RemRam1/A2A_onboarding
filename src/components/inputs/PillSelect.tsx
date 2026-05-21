import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PillOption {
  value: string;
  label: string;
  emoji?: string;
  hint?: string;
}

interface PillSelectProps {
  options: readonly PillOption[];
  value: string;
  onChange: (v: string) => void;
  layoutGroupId: string;
  columns?: 2 | 3 | 4;
}

/**
 * Replaces native <select> with a grid of tappable pill cards.
 * The active card glows + has a shimmer ring.
 */
export function PillSelect({
  options,
  value,
  onChange,
  layoutGroupId,
  columns = 3,
}: PillSelectProps) {
  const colClass =
    columns === 2
      ? "grid-cols-2"
      : columns === 3
      ? "grid-cols-2 sm:grid-cols-3"
      : "grid-cols-2 sm:grid-cols-4";

  return (
    <div className={cn("grid gap-2", colClass)}>
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <motion.button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            className={cn(
              "relative text-left px-3 py-3 rounded-2xl border transition-colors",
              active
                ? "bg-white border-transparent shadow-lg shadow-brand-violet/25"
                : "bg-white/55 border-white/70 hover:bg-white"
            )}
          >
            {active && (
              <motion.div
                layoutId={`${layoutGroupId}-active`}
                className="absolute inset-0 rounded-2xl ring-2 ring-brand-violet/70"
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
              />
            )}
            <div className="relative flex items-start gap-2">
              {opt.emoji && (
                <span className="text-lg leading-none">{opt.emoji}</span>
              )}
              <div className="min-w-0">
                <div
                  className={cn(
                    "text-sm font-bold truncate",
                    active ? "text-brand-violet" : "text-ink-800"
                  )}
                >
                  {opt.label}
                </div>
                {opt.hint && (
                  <div className="text-[11px] text-ink-500 truncate">
                    {opt.hint}
                  </div>
                )}
              </div>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}
