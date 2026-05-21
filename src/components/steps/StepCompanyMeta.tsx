import { StepShell } from "./StepShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PillSelect } from "@/components/inputs/PillSelect";
import { useOnboarding } from "@/store/onboardingStore";
import { INDUSTRIES, COMPANY_SIZES } from "@/data/catalog";
import { Globe, MapPin } from "lucide-react";

export function StepCompanyMeta() {
  const {
    industry,
    companySize,
    country,
    website,
    set,
    next,
    prev,
  } = useOnboarding();

  const ready = !!industry && !!companySize;

  const industryOptions = INDUSTRIES.map((i) => ({
    value: i.value,
    label: i.value,
    emoji: i.emoji,
  }));

  return (
    <StepShell
      eyebrow="Step 3 · Place on the map"
      title="Where do you live (in the market)?"
      subtitle="Industry tells the matcher what neighbourhood you're in. Size tells it how loud you can shout."
      onBack={prev}
      onNext={next}
      nextDisabled={!ready}
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <Label>Industry</Label>
          <PillSelect
            options={industryOptions}
            value={industry}
            onChange={(v) => set("industry", v)}
            layoutGroupId="industry"
            columns={3}
          />
        </div>

        <div className="space-y-2">
          <Label>Team size</Label>
          <PillSelect
            options={COMPANY_SIZES.map((s) => ({
              value: s.value,
              label: s.label,
              emoji: s.emoji,
              hint: s.hint,
            }))}
            value={companySize}
            onChange={(v) => set("companySize", v)}
            layoutGroupId="size"
            columns={2}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="country">Country</Label>
            <div className="relative">
              <MapPin className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
              <Input
                id="country"
                placeholder="Singapore"
                value={country}
                onChange={(e) => set("country", e.target.value)}
                className="pl-11"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="website">Website</Label>
            <div className="relative">
              <Globe className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
              <Input
                id="website"
                type="url"
                placeholder="https://acme.com"
                value={website}
                onChange={(e) => set("website", e.target.value)}
                className="pl-11"
              />
            </div>
          </div>
        </div>
      </div>
    </StepShell>
  );
}
