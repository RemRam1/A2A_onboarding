import { useState } from "react";
import { motion } from "framer-motion";
import { StepShell } from "./StepShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useOnboarding } from "@/store/onboardingStore";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

function passwordStrength(pw: string) {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  return score; // 0..4
}

const strengthMeta = [
  { label: "Too short", color: "#ef4444", width: "20%" },
  { label: "Weak", color: "#f97316", width: "40%" },
  { label: "Okay", color: "#eab308", width: "60%" },
  { label: "Good", color: "#10b981", width: "80%" },
  { label: "Excellent", color: "#7c5cff", width: "100%" },
];

export function StepAccount() {
  const { email, password, set, next, prev } = useOnboarding();
  const [showPw, setShowPw] = useState(false);

  const score = passwordStrength(password);
  const meta = strengthMeta[score];
  const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const ready = emailOk && score >= 2;

  return (
    <StepShell
      eyebrow="Step 1 · Your seat"
      title="Claim your spot"
      subtitle="We'll send your badge here. Use a real address — partners reply to it."
      onBack={prev}
      onNext={next}
      nextDisabled={!ready}
    >
      <div className="space-y-5">
        <div className="space-y-1.5">
          <Label htmlFor="email">Work email</Label>
          <div className="relative">
            <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={(e) => set("email", e.target.value)}
              className="pl-11"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" />
            <Input
              id="password"
              type={showPw ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Min 8 chars, mix it up"
              value={password}
              onChange={(e) => set("password", e.target.value)}
              className="pl-11 pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-ink-400 hover:text-ink-700 hover:bg-white"
              aria-label="Toggle password visibility"
            >
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {/* Strength bar */}
          <div className="pt-2 space-y-1">
            <div className="h-1.5 rounded-full bg-ink-100 overflow-hidden">
              <motion.div
                className={cn("h-full rounded-full")}
                animate={{ width: meta.width, backgroundColor: meta.color }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-ink-400">Password strength</span>
              <span className="font-semibold" style={{ color: meta.color }}>
                {password ? meta.label : "—"}
              </span>
            </div>
          </div>
        </div>

        <div className="text-[11px] text-ink-400 leading-relaxed">
          By continuing you agree to the demo terms. This page does not
          actually create an account — it's a frontend demo.
        </div>
      </div>
    </StepShell>
  );
}
