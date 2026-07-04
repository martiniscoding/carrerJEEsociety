import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={error || undefined}
        className={cn(
          "flex min-h-[120px] w-full rounded-xl border bg-surface-light/60 px-4 py-3 text-sm text-foreground placeholder:text-muted/70 transition-colors duration-200",
          "border-border focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent/30",
          "disabled:cursor-not-allowed disabled:opacity-50 resize-y",
          error && "border-red-500/70 focus:border-red-500 focus:ring-red-500/30",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
