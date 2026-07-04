"use client";

import { useFormContext } from "react-hook-form";
import type { ApplicationFormValues } from "@/lib/validations/application";
import { FormField } from "@/components/apply/form-field";
import { Textarea } from "@/components/ui/textarea";

export function AboutSection() {
  const { register, watch, formState: { errors } } = useFormContext<ApplicationFormValues>();
  const value = watch("about") ?? "";

  return (
    <FormField label="About You" error={errors.about?.message}>
      <Textarea
        {...register("about")}
        placeholder="Tell us a bit about yourself — your background, interests, what excites you about this role, or anything else you'd like us to know."
        className="min-h-[140px] resize-y"
        maxLength={1000}
      />
      <p className="mt-1.5 text-right text-xs text-muted">{value.length} / 1000</p>
    </FormField>
  );
}
