import * as React from "react";
import { motion } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface ChatInputProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  recommendedMin?: number;
  maxLength?: number;
  className?: string;
}

/**
 * Big "talk to me" textarea with a character progress ring + sparkle hint
 * once the recommended min length is reached.
 */
export function ChatInput({
  value,
  onChange,
  placeholder,
  rows = 4,
  recommendedMin = 60,
  maxLength = 280,
  className,
}: ChatInputProps) {
  const len = value.length;
  const ratio = Math.min(len / maxLength, 1);
  const reachedMin = len >= recommendedMin;

  return (
    <div className={cn("relative", className)}>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value.slice(0, maxLength))}
        placeholder={placeholder}
        rows={rows}
        className="pr-16 text-lg"
      />
      {/* Char ring */}
      <div className="absolute right-3 bottom-3 flex items-center gap-2">
        {reachedMin && (
          <motion.span
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full"
          >
            Looking good
          </motion.span>
        )}
        <div className="relative w-9 h-9">
          <svg viewBox="0 0 40 40" className="w-9 h-9 -rotate-90">
            <circle
              cx="20"
              cy="20"
              r="16"
              stroke="rgba(15,19,48,0.08)"
              strokeWidth="4"
              fill="none"
            />
            <motion.circle
              cx="20"
              cy="20"
              r="16"
              stroke={reachedMin ? "#62e2c0" : "#7c5cff"}
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={2 * Math.PI * 16}
              initial={false}
              animate={{ strokeDashoffset: 2 * Math.PI * 16 * (1 - ratio) }}
              transition={{ type: "spring", stiffness: 90, damping: 20 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold tabular-nums text-ink-700">
            {len}
          </div>
        </div>
      </div>
    </div>
  );
}
