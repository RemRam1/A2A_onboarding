import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { X, Plus } from "lucide-react";

interface TagCloudProps {
  pool: readonly string[];
  selected: string[];
  onToggle: (tag: string) => void;
  layoutGroupId: string;
}

/**
 * Bouncy tag cloud where selected tags physically migrate to the top
 * "selected" tray via shared layout animations.
 */
export function TagCloud({ pool, selected, onToggle, layoutGroupId }: TagCloudProps) {
  const available = pool.filter((t) => !selected.includes(t));

  return (
    <div className="space-y-4">
      {/* Selected tray */}
      <div
        className={cn(
          "min-h-[60px] rounded-2xl border-2 border-dashed p-3",
          selected.length === 0
            ? "border-ink-200 bg-white/30"
            : "border-brand-violet/40 bg-brand-violet/5"
        )}
      >
        {selected.length === 0 ? (
          <div className="text-xs text-ink-400 italic flex items-center justify-center h-full py-2">
            Tap any tag below — they'll fly up here.
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {selected.map((tag) => (
                <motion.button
                  key={tag}
                  layoutId={`${layoutGroupId}-${tag}`}
                  onClick={() => onToggle(tag)}
                  className="group inline-flex items-center gap-1 px-3 py-1.5 rounded-full shimmer-bg animate-shimmer text-white text-sm font-semibold shadow-md shadow-brand-violet/30"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 350, damping: 22 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                >
                  {tag}
                  <X className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100" />
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Pool */}
      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {available.map((tag) => (
            <motion.button
              key={tag}
              layoutId={`${layoutGroupId}-${tag}`}
              onClick={() => onToggle(tag)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/60 backdrop-blur border border-white/70 text-sm font-medium text-ink-700 hover:bg-white hover:border-brand-violet/40 hover:text-brand-violet"
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 360, damping: 22 }}
            >
              <Plus className="w-3 h-3 opacity-60" />
              {tag}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
