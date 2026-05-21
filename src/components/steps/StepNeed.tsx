import { StepShell } from "./StepShell";
import { ChatInput } from "@/components/inputs/ChatInput";
import { TagCloud } from "@/components/inputs/TagCloud";
import { ItemCardEditor } from "@/components/inputs/ItemCardEditor";
import { Label } from "@/components/ui/label";
import { useOnboarding } from "@/store/onboardingStore";
import { NEED_TAGS } from "@/data/catalog";

export function StepNeed() {
  const {
    needSummary,
    needTags,
    needItems,
    set,
    next,
    prev,
  } = useOnboarding();

  const toggle = (tag: string) => {
    set(
      "needTags",
      needTags.includes(tag)
        ? needTags.filter((t) => t !== tag)
        : [...needTags, tag]
    );
  };

  const ready = needSummary.trim().length >= 20 && needTags.length >= 1;

  return (
    <StepShell
      eyebrow="Step 6 · Wishlist"
      title={
        <>
          And what are you <span className="text-gradient">hunting for?</span>
        </>
      }
      subtitle="Be greedy. The more specific the wish, the better the match."
      onBack={prev}
      onNext={next}
      nextDisabled={!ready}
    >
      <div className="space-y-7">
        <div className="space-y-2">
          <Label>Describe your ideal partner</Label>
          <ChatInput
            value={needSummary}
            onChange={(v) => set("needSummary", v)}
            placeholder="Looking for European distributors with FMCG retail relationships, plus an engineering partner who can integrate our API in under a sprint."
            rows={4}
            recommendedMin={40}
            maxLength={320}
          />
        </div>

        <div className="space-y-2">
          <Label>Type of partner — at least one</Label>
          <TagCloud
            pool={NEED_TAGS}
            selected={needTags}
            onToggle={toggle}
            layoutGroupId="need"
          />
        </div>

        <div className="space-y-2">
          <Label>Specific asks (up to 3, optional)</Label>
          <ItemCardEditor
            items={needItems}
            onChange={(items) => set("needItems", items)}
            max={3}
            titlePlaceholder="e.g. European Distribution Partner"
            descPlaceholder="One line of context (optional)"
            toneClass="from-brand-pink/15 to-brand-peach/15"
          />
        </div>
      </div>
    </StepShell>
  );
}
