import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useOnboarding } from "@/store/onboardingStore";
import { fireSmallConfetti } from "@/components/feedback/ConfettiBurst";
import { CheckCircle2, Copy, RotateCcw, Sparkles, ArrowRight } from "lucide-react";

export function StepSuccess() {
  const reset = useOnboarding((s) => s.reset);
  const company = useOnboarding((s) => s.company);
  const name = useOnboarding((s) => s.name);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => fireSmallConfetti(), 700);
    return () => clearTimeout(t);
  }, []);

  const cardUrl = `${window.location.origin}/?card=${encodeURIComponent(
    company || "demo"
  )}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cardUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="text-center space-y-7 pt-6"
    >
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
        className="mx-auto w-24 h-24 rounded-full shimmer-bg animate-shimmer flex items-center justify-center shadow-2xl shadow-brand-violet/40"
      >
        <CheckCircle2 className="w-12 h-12 text-white" />
      </motion.div>

      <div className="space-y-2">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          You're <span className="text-gradient">live.</span>
        </h1>
        <p className="text-base text-ink-500 max-w-md mx-auto">
          {name ? `Nice work, ${name}. ` : ""}Your card is ready to meet some
          humans. Share the link or jump straight to the marketplace.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-4 max-w-md mx-auto flex items-center gap-3"
      >
        <Sparkles className="w-4 h-4 text-brand-violet shrink-0" />
        <div className="flex-1 text-left text-xs font-mono text-ink-700 truncate">
          {cardUrl}
        </div>
        <Button size="sm" variant="outline" onClick={copy}>
          <Copy className="w-3.5 h-3.5" />
          {copied ? "Copied" : "Copy"}
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-3"
      >
        <Button size="lg">
          Open marketplace <ArrowRight className="w-4 h-4" />
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={() => {
            reset();
          }}
        >
          <RotateCcw className="w-4 h-4" /> Run demo again
        </Button>
      </motion.div>

      <div className="text-[11px] text-ink-400 pt-4">
        Demo only — your data lives in <code>localStorage</code> as
        <code> rezollo_demo_profile</code>.
      </div>
    </motion.div>
  );
}
