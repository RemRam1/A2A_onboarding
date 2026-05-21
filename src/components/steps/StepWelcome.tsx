import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useOnboarding } from "@/store/onboardingStore";
import { ArrowRight, Sparkles, Zap, HeartHandshake } from "lucide-react";

export function StepWelcome() {
  const next = useOnboarding((s) => s.next);
  const reset = useOnboarding((s) => s.reset);
  const hasDraft =
    useOnboarding(
      (s) =>
        s.email || s.name || s.company || s.industry || s.description
    ) !== "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      className="text-center space-y-8 pt-8"
    >
      <motion.div
        initial={{ scale: 0.6, rotate: -12, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.1 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/60 border border-white/70 text-xs font-bold uppercase tracking-[0.2em] text-brand-violet"
      >
        <Sparkles className="w-3.5 h-3.5" /> A 2-minute warm-up
      </motion.div>

      <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.05]">
        Let's build your
        <br />
        <span className="text-gradient">partnership card.</span>
      </h1>

      <p className="text-base sm:text-lg text-ink-500 max-w-md mx-auto">
        Eight tiny questions. Real answers. We'll turn them into a card the
        right partners can't resist.
      </p>

      <div className="grid grid-cols-3 gap-3 max-w-md mx-auto pt-2">
        {[
          { icon: Zap, label: "Fast", sub: "≈ 2 min" },
          { icon: HeartHandshake, label: "Human", sub: "No jargon" },
          { icon: Sparkles, label: "Pretty", sub: "Promise" },
        ].map((f, i) => (
          <motion.div
            key={f.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.08 }}
            className="glass rounded-2xl px-3 py-3"
          >
            <f.icon className="w-4 h-4 text-brand-violet mx-auto" />
            <div className="text-sm font-bold text-ink-900 mt-1">{f.label}</div>
            <div className="text-[11px] text-ink-500">{f.sub}</div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="flex flex-col items-center gap-3 pt-2"
      >
        <Button size="lg" onClick={next} className="px-10 animate-pulseGlow">
          Let's go <ArrowRight className="w-5 h-5" />
        </Button>
        {hasDraft && (
          <button
            onClick={() => {
              reset();
            }}
            className="text-xs text-ink-400 hover:text-ink-700 underline-offset-4 hover:underline"
          >
            Clear saved draft
          </button>
        )}
      </motion.div>
    </motion.div>
  );
}
