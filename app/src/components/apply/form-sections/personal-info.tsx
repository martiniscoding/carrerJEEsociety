"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import type { ApplicationFormValues } from "@/lib/validations/application";
import { FormField } from "@/components/apply/form-field";

export function PersonalInfoSection() {
  const {
    register,
    formState: { errors },
  } = useFormContext<ApplicationFormValues>();

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <FormField label="Full Name" required error={errors.name?.message} className="sm:col-span-2">
        <Input placeholder="Aditya Sharma" {...register("name")} error={!!errors.name} />
      </FormField>

      <FormField label="Email" required error={errors.email?.message}>
        <Input type="email" placeholder="you@example.com" {...register("email")} error={!!errors.email} />
      </FormField>

      <FormField label="Phone Number" required error={errors.phone?.message}>
        <Input type="tel" placeholder="+91 98765 43210" {...register("phone")} error={!!errors.phone} />
      </FormField>

      <FormField label="Age" error={errors.age?.message as string | undefined}>
        <Input type="number" placeholder="20" {...register("age")} error={!!errors.age} />
      </FormField>

      <FormField label="Current College">
        <Input placeholder="IIT Bombay" {...register("college")} />
      </FormField>
    </div>
  );
}
