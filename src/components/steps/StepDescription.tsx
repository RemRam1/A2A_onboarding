import { useState } from "react";
import { StepShell } from "./StepShell";
import { ChatInput } from "@/components/inputs/ChatInput";
import { EmojiReactor } from "@/components/feedback/EmojiReactor";
import { useOnboarding } from "@/store/onboardingStore";

export function StepDescription() {
  const { description, set, next, prev } = useOnboarding();
  const [reacted, setReacted] = useState(false);

  const ready = description.trim().length >= 30;

  return (
    <StepShell
      eyebrow="Step 4 · Pitch"
      title={
        <>
          Your <span className="text-gradient">elevator pitch</span>.
        </>
      }
      subtitle="One sentence. The one you say to a stranger in a bar. Brag a little — it's allowed here."
      onBack={prev}
      onNext={next}
      nextDisabled={!ready}
    >
      <div className="relative">
        <ChatInput
          value={description}
          onChange={(v) => {
            set("description", v);
            if (!reacted && v.length >= 60) {
              setReacted(true);
              setTimeout(() => setReacted(false), 1500);
            }
          }}
          placeholder="We help mid-market logistics teams cut last-mile cost by 22% with predictive routing — and we make it dead simple to deploy."
          rows={5}
          recommendedMin={60}
          maxLength={280}
        />
        <EmojiReactor
          show={reacted}
          emojis={["✨", "🔥", "🚀", "💫", "🎯"]}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-ink-500">
        <div className="rounded-xl bg-white/40 border border-white/70 px-3 py-2">
          <strong className="text-ink-700">Tip:</strong> lead with the customer
          win, not the tech.
        </div>
        <div className="rounded-xl bg-white/40 border border-white/70 px-3 py-2">
          <strong className="text-ink-700">Tip:</strong> a number always helps.
        </div>
      </div>
    </StepShell>
  );
}
