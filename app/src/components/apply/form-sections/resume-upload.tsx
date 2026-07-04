"use client";

import { useFormContext } from "react-hook-form";
import { FileUpload } from "@/components/apply/file-upload";
import type { ApplicationFormValues } from "@/lib/validations/application";
import { FormField } from "@/components/apply/form-field";
import { MAX_RESUME_SIZE_MB } from "@/lib/constants";

export function ResumeUploadSection() {
  const { setValue, watch } = useFormContext<ApplicationFormValues>();
  const resumeUrl = watch("resumeUrl");

  return (
    <FormField label="Resume" hint={`PDF, DOC or DOCX, up to ${MAX_RESUME_SIZE_MB}MB. Optional.`}>
      <FileUpload
        endpoint="resumeUploader"
        value={resumeUrl}
        onChange={(url) => setValue("resumeUrl", url ?? "", { shouldValidate: true })}
        accept=".pdf,.doc,.docx"
        helperText={`PDF, DOC, DOCX up to ${MAX_RESUME_SIZE_MB}MB`}
      />
    </FormField>
  );
}
