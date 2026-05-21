import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "w-full px-4 py-3 rounded-2xl bg-white/70 backdrop-blur border border-white/70",
      "text-ink-900 placeholder:text-ink-400 text-base leading-relaxed resize-none",
      "shadow-inner shadow-white/40",
      "focus:outline-none focus:ring-2 focus:ring-brand-violet/60 focus:bg-white",
      "transition-all duration-200",
      className
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
