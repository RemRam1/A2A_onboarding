import { StepShell } from "./StepShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useOnboarding } from "@/store/onboardingStore";
import { motion } from "framer-motion";
import { User, Building2 } from "lucide-react";

export function StepIdentity() {
  const { name, company, set, next, prev } = useOnboarding();
  const ready = name.trim().length >= 2 && company.trim().length >= 2;

  return (
    <StepShell
      eyebrow="Step 2 · Identity"
      title={
        <>
          So… <span className="text-gradient">how should I introduce you?</span>
        </>
      }
      subtitle="Your name shows up in matches. Your company shows up everywhere."
      onBack={prev}
      onNext={next}
      nextDisabled={!ready}
    >
      <div className="space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-1.5"
        >
          <Label htmlFor="name">Your name</Label>
          <div className="relative">
            <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
            <Input
              id="name"
              autoComplete="name"
              placeholder="Jamie Chen"
              value={name}
              onChange={(e) => set("name", e.target.value)}
              className="pl-11"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-1.5"
        >
          <Label htmlFor="company">Company</Label>
          <div className="relative">
            <Building2 className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
            <Input
              id="company"
              autoComplete="organization"
              placeholder="Acme Robotics"
              value={company}
              onChange={(e) => set("company", e.target.value)}
              className="pl-11"
            />
          </div>
        </motion.div>

        {name && company && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-gradient-to-br from-brand-violet/10 to-brand-pink/10 border border-white/70 p-4"
          >
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-violet">
              Preview
            </div>
            <div className="mt-1 text-base">
              Hey, this is <strong className="text-ink-900">{name}</strong> from
              <strong className="text-ink-900"> {company}</strong>.
            </div>
          </motion.div>
        )}
      </div>
    </StepShell>
  );
}
