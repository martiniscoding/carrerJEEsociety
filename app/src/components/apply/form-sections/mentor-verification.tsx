"use client";

import { useFormContext } from "react-hook-form";
import { motion } from "framer-motion";
import { ShieldAlert } from "lucide-react";
import { FileUpload } from "@/components/apply/file-upload";
import type { ApplicationFormValues } from "@/lib/validations/application";
import { FormField } from "@/components/apply/form-field";
import { MAX_IIT_CARD_SIZE_MB } from "@/lib/constants";

export function MentorVerificationSection() {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<ApplicationFormValues>();
  const iitCardUrl = watch("iitCardUrl");

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden rounded-2xl border border-brand-accent/30 bg-brand-accent/[0.06] p-6"
    >
      <div className="mb-4 flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
        <div>
          <h3 className="font-display text-base font-semibold text-foreground">Mentor Verification</h3>
          <p className="mt-1 text-sm text-muted">
            Mentor applicants must upload a valid IIT College ID Card. Applications cannot be
            submitted without this verification.
          </p>
        </div>
      </div>

      <FormField
        label="IIT College ID Card"
        required
        error={errors.iitCardUrl?.message}
        hint={`PDF, JPG or PNG, up to ${MAX_IIT_CARD_SIZE_MB}MB`}
      >
        <FileUpload
          endpoint="iitCardUploader"
          value={iitCardUrl}
          onChange={(url) => setValue("iitCardUrl", url ?? "", { shouldValidate: true })}
          accept=".pdf,.jpg,.jpeg,.png"
          helperText={`PDF, JPG, PNG up to ${MAX_IIT_CARD_SIZE_MB}MB`}
          error={errors.iitCardUrl?.message}
        />
      </FormField>
    </motion.div>
  );
}
