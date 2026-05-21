import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "violet" | "pink" | "peach" | "sky" | "mint" | "neutral";

const tones: Record<Tone, string> = {
  violet: "bg-brand-violet/15 text-brand-violet",
  pink: "bg-brand-pink/15 text-brand-pink",
  peach: "bg-brand-peach/20 text-amber-700",
  sky: "bg-brand-sky/20 text-sky-700",
  mint: "bg-brand-mint/20 text-emerald-700",
  neutral: "bg-ink-900/5 text-ink-700",
};

export function Badge({
  className,
  tone = "neutral",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}
