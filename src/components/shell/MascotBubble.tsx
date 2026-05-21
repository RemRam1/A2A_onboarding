import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MASCOT_LINES } from "@/data/catalog";

interface MascotBubbleProps {
  step: number;
}

/**
 * Floating mascot avatar in the corner with a typewriter speech bubble.
 * Cycles through MASCOT_LINES[step] every ~5 seconds.
 */
export function MascotBubble({ step }: MascotBubbleProps) {
  const lines = MASCOT_LINES[step] ?? [""];
  const [lineIdx, setLineIdx] = useState(0);
  const [shown, setShown] = useState("");

  // Reset on step change.
  useEffect(() => {
    setLineIdx(0);
  }, [step]);

  // Rotate lines.
  useEffect(() => {
    if (lines.length <= 1) return;
    const t = setInterval(() => {
      setLineIdx((i) => (i + 1) % lines.length);
    }, 5200);
    return () => clearInterval(t);
  }, [lines.length]);

  // Typewriter for current line.
  useEffect(() => {
    setShown("");
    const target = lines[lineIdx] ?? "";
    let i = 0;
    const t = setInterval(() => {
      i += 1;
      setShown(target.slice(0, i));
      if (i >= target.length) clearInterval(t);
    }, 28);
    return () => clearInterval(t);
  }, [lineIdx, lines]);

  return (
    <div className="pointer-events-none fixed bottom-5 left-5 sm:bottom-8 sm:left-8 z-40 flex items-end gap-3 max-w-[min(92vw,420px)]">
      <motion.div
        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-xl shadow-brand-violet/30 shimmer-bg animate-shimmer flex items-center justify-center text-2xl sm:text-3xl"
        animate={{ y: [0, -6, 0], rotate: [0, -3, 3, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span aria-hidden>🦊</span>
      </motion.div>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${step}-${lineIdx}`}
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={{ duration: 0.35 }}
          className="relative glass rounded-2xl px-4 py-3 text-sm text-ink-800 leading-snug"
          style={{ borderBottomLeftRadius: 6 }}
        >
          {shown}
          <span className="inline-block w-[2px] h-3 bg-ink-800 ml-0.5 align-middle animate-pulse" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
