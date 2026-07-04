"use client";

import { useFormContext } from "react-hook-form";
import type { JobRole } from "@prisma/client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { ApplicationFormValues } from "@/lib/validations/application";
import { FormField } from "@/components/apply/form-field";

export function RoleSelectionSection({ roles }: { roles: JobRole[] }) {
  const {
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<ApplicationFormValues>();

  return (
    <FormField label="Select Position" required error={errors.role?.message}>
      <Select value={watch("role")} onValueChange={(v) => setValue("role", v, { shouldValidate: true })}>
        <SelectTrigger error={!!errors.role}>
          <SelectValue placeholder="Choose the role you're applying for" />
        </SelectTrigger>
        <SelectContent>
          {roles.map((role) => (
            <SelectItem key={role.id} value={role.slug}>
              {role.title} — {role.department}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormField>
  );
}
