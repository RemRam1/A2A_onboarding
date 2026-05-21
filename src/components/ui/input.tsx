import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      "w-full h-12 px-4 rounded-2xl bg-white/70 backdrop-blur border border-white/70",
      "text-ink-900 placeholder:text-ink-400 text-base",
      "shadow-inner shadow-white/40",
      "focus:outline-none focus:ring-2 focus:ring-brand-violet/60 focus:bg-white",
      "transition-all duration-200",
      className
    )}
    {...props}
  />
));
Input.displayName = "Input";
