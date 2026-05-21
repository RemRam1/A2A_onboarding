import { useState } from "react";
import { motion } from "framer-motion";
import { StepShell } from "./StepShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useOnboarding } from "@/store/onboardingStore";
import { COMPANY_SIZES, INDUSTRIES } from "@/data/catalog";
import { mockSubmitProfile, mockSignup } from "@/lib/mockApi";
import { fireBigConfetti } from "@/components/feedback/ConfettiBurst";
import { RotateCw, Sparkles, Globe, MapPin, Send } from "lucide-react";
import { cn } from "@/lib/utils";

export function StepReview() {
  const state = useOnboarding();
  const [flipped, setFlipped] = useState(false);
  const [loading, setLoading] = useState(false);

  const sizeMeta = COMPANY_SIZES.find((s) => s.value === state.companySize);
  const industryMeta = INDUSTRIES.find((i) => i.value === state.industry);

  const submit = async () => {
    setLoading(true);
    try {
      await mockSignup({
        email: state.email,
        password: state.password,
        name: state.name,
        company: state.company,
      });
      await mockSubmitProfile({
        email: state.email,
        name: state.name,
        company: state.company,
        website: state.website || undefined,
        industry: state.industry,
        companySize: state.companySize,
        country: state.country || undefined,
        description: state.description,
        offeringSummary: state.offeringSummary,
        offeringTags: state.offeringTags,
        offeringItems: state.offeringItems,
        needSummary: state.needSummary,
        needTags: state.needTags,
        needItems: state.needItems,
      });
      fireBigConfetti();
      state.next();
    } finally {
      setLoading(false);
    }
  };

  return (
    <StepShell
      eyebrow="Step 7 · Final look"
      title={
        <>
          Here's <span className="text-gradient">your card.</span>
        </>
      }
      subtitle="Tap the card to flip it. Submit when it feels like you."
      onBack={state.prev}
      hideFooter
    >
      <div className="space-y-6">
        {/* The 3D business card */}
        <div className="perspective">
          <motion.button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            whileHover={{ y: -4 }}
            className={cn("relative w-full aspect-[16/10] flip-3d outline-none", flipped && "is-flipped")}
            aria-label="Flip card"
          >
            {/* Front */}
            <div className="flip-face absolute inset-0 rounded-[28px] shimmer-bg animate-shimmer text-white p-7 sm:p-8 flex flex-col justify-between shadow-2xl shadow-brand-violet/40">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.24em] opacity-80">
                    Rezollo · Partner Card
                  </div>
                  <div className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                    {state.company || "Your Company"}
                  </div>
                  <div className="text-sm opacity-90">{state.name || "Your Name"}</div>
                </div>
                <Sparkles className="w-6 h-6 opacity-90" />
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {industryMeta && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur">
                    {industryMeta.emoji} {industryMeta.value}
                  </span>
                )}
                {sizeMeta && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur">
                    {sizeMeta.emoji} {sizeMeta.label}
                  </span>
                )}
                {state.country && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur">
                    <MapPin className="w-3 h-3" /> {state.country}
                  </span>
                )}
              </div>
              <div className="absolute bottom-3 right-4 text-[10px] uppercase tracking-[0.24em] opacity-70 flex items-center gap-1">
                <RotateCw className="w-3 h-3" /> Tap to flip
              </div>
            </div>

            {/* Back */}
            <div className="flip-face flip-back absolute inset-0 rounded-[28px] glass p-6 sm:p-7 text-left text-ink-900 overflow-auto scroll-soft">
              <div className="space-y-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600">
                    Offers
                  </div>
                  <div className="text-sm mt-0.5">{state.offeringSummary || "—"}</div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {state.offeringTags.map((t) => (
                      <Badge key={t} tone="mint">{t}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-sky-600">
                    Looking for
                  </div>
                  <div className="text-sm mt-0.5">{state.needSummary || "—"}</div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {state.needTags.map((t) => (
                      <Badge key={t} tone="sky">{t}</Badge>
                    ))}
                  </div>
                </div>
                {state.website && (
                  <div className="flex items-center gap-1 text-xs text-brand-violet">
                    <Globe className="w-3 h-3" /> {state.website}
                  </div>
                )}
              </div>
              <div className="absolute bottom-3 right-4 text-[10px] uppercase tracking-[0.24em] text-ink-400 flex items-center gap-1">
                <RotateCw className="w-3 h-3" /> Tap to flip
              </div>
            </div>
          </motion.button>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button variant="outline" onClick={state.prev} size="lg">
            Back
          </Button>
          <Button
            size="lg"
            onClick={submit}
            disabled={loading}
            className="flex-1"
          >
            {loading ? "Shipping…" : (
              <>
                Ship my card <Send className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </div>
    </StepShell>
  );
}
