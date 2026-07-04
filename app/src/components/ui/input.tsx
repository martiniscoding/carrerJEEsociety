import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        aria-invalid={error || undefined}
        className={cn(
          "flex h-12 w-full rounded-xl border bg-surface-light/60 px-4 text-sm text-foreground placeholder:text-muted/70 transition-colors duration-200",
          "border-border focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/30",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-red-500/70 focus:border-red-500 focus:ring-red-500/30",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
