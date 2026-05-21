import { StepShell } from "./StepShell";
import { ChatInput } from "@/components/inputs/ChatInput";
import { TagCloud } from "@/components/inputs/TagCloud";
import { ItemCardEditor } from "@/components/inputs/ItemCardEditor";
import { Label } from "@/components/ui/label";
import { useOnboarding } from "@/store/onboardingStore";
import { OFFERING_TAGS } from "@/data/catalog";

export function StepOffering() {
  const {
    offeringSummary,
    offeringTags,
    offeringItems,
    set,
    next,
    prev,
  } = useOnboarding();

  const toggle = (tag: string) => {
    set(
      "offeringTags",
      offeringTags.includes(tag)
        ? offeringTags.filter((t) => t !== tag)
        : [...offeringTags, tag]
    );
  };

  const ready = offeringSummary.trim().length >= 20 && offeringTags.length >= 1;

  return (
    <StepShell
      eyebrow="Step 5 · Offer"
      title={
        <>
          What can you <span className="text-gradient">bring to the table?</span>
        </>
      }
      subtitle="Products, channels, expertise, even relationships. Anything a partner could plug into."
      onBack={prev}
      onNext={next}
      nextDisabled={!ready}
    >
      <div className="space-y-7">
        <div className="space-y-2">
          <Label>One-paragraph summary</Label>
          <ChatInput
            value={offeringSummary}
            onChange={(v) => set("offeringSummary", v)}
            placeholder="We bring a 3000-store distribution network across SEA, plus a logistics SaaS that any reseller can white-label in 48 hours."
            rows={4}
            recommendedMin={40}
            maxLength={320}
          />
        </div>

        <div className="space-y-2">
          <Label>Tag what fits — at least one</Label>
          <TagCloud
            pool={OFFERING_TAGS}
            selected={offeringTags}
            onToggle={toggle}
            layoutGroupId="offering"
          />
        </div>

        <div className="space-y-2">
          <Label>Highlight up to 3 specifics (optional)</Label>
          <ItemCardEditor
            items={offeringItems}
            onChange={(items) => set("offeringItems", items)}
            max={3}
            titlePlaceholder="e.g. White-label SaaS Platform"
            descPlaceholder="One line of context (optional)"
            toneClass="from-brand-violet/15 to-brand-sky/15"
          />
        </div>
      </div>
    </StepShell>
  );
}
