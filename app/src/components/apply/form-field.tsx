"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
  htmlFor?: string;
}

export function FormField({ label, required, error, hint, className, children, htmlFor }: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label required={required} htmlFor={htmlFor}>
        {label}
      </Label>
      {children}
      {hint && !error && <p className="text-xs text-muted">{hint}</p>}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-xs text-red-400"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
