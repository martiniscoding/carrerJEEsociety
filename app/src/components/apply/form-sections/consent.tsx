"use client";

import { useFormContext } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import type { ApplicationFormValues } from "@/lib/validations/application";

export function ConsentSection() {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<ApplicationFormValues>();

  return (
    <div>
      <div className="flex items-start gap-3 rounded-xl border border-border bg-surface-light/40 p-4">
        <Checkbox
          id="consent"
          checked={watch("consent")}
          onCheckedChange={(checked) => setValue("consent", checked === true, { shouldValidate: true })}
          error={!!errors.consent}
        />
        <label htmlFor="consent" className="cursor-pointer text-sm leading-relaxed text-foreground/80">
          I certify that all information provided in this application is correct and accurate to the
          best of my knowledge.
        </label>
      </div>
      {errors.consent && <p className="mt-1.5 text-xs text-red-400">{errors.consent.message}</p>}
    </div>
  );
}
