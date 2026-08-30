"use client";

import { useFormContext, Controller } from "react-hook-form";
import type { ApplicationFormValues } from "@/lib/validations/application";
import { FormField } from "@/components/apply/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const YEARS = ["1st year", "2nd year", "3rd year", "4th year", "5th year / Dual", "M.Tech / PG"];
const HOURS = ["20 hours", "20–25 hours", "25–30 hours", "30+ hours"];
const SLOTS = ["Morning (6–10 AM)", "Afternoon (12–4 PM)", "Evening (6–10 PM)", "Late night (10 PM–12 AM)", "Flexible"];

function RadioGroup({ name, options, error }: { name: keyof ApplicationFormValues; options: string[]; error?: string }) {
  const { register } = useFormContext<ApplicationFormValues>();
  return (
    <div className={cn("flex flex-col gap-2", error && "")}>
      {options.map((opt) => (
        <label key={opt} className="flex cursor-pointer items-center gap-3 text-sm text-foreground/80">
          <input type="radio" value={opt} {...register(name)} className="accent-brand-accent h-4 w-4" />
          {opt}
        </label>
      ))}
    </div>
  );
}

function CheckboxGroup({ name, options, error }: { name: keyof ApplicationFormValues; options: string[]; error?: string }) {
  const { watch, setValue } = useFormContext<ApplicationFormValues>();
  const raw = (watch(name) as string) ?? "";
  const selected = raw ? raw.split(",") : [];

  const toggle = (opt: string) => {
    const next = selected.includes(opt) ? selected.filter((s) => s !== opt) : [...selected, opt];
    setValue(name, next.join(",") as never, { shouldValidate: true });
  };

  return (
    <div className="flex flex-col gap-2">
      {options.map((opt) => (
        <label key={opt} className="flex cursor-pointer items-center gap-3 text-sm text-foreground/80">
          <input
            type="checkbox"
            checked={selected.includes(opt)}
            onChange={() => toggle(opt)}
            className="accent-brand-accent h-4 w-4"
          />
          {opt}
        </label>
      ))}
    </div>
  );
}

export function MentorApplicationSection() {
  const { register, formState: { errors } } = useFormContext<ApplicationFormValues>();

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

      {/* City */}
      <FormField label="City" required error={errors.mentorCity?.message}>
        <Input placeholder="Mumbai" {...register("mentorCity")} error={!!errors.mentorCity} />
      </FormField>

      {/* Date of birth */}
      <FormField label="Date of Birth" required error={errors.mentorDob?.message}>
        <Input type="date" {...register("mentorDob")} error={!!errors.mentorDob} />
      </FormField>

      {/* Branch */}
      <FormField label="Branch" required error={errors.mentorBranch?.message}>
        <Input placeholder="Computer Science" {...register("mentorBranch")} error={!!errors.mentorBranch} />
      </FormField>

      {/* CGPA */}
      <FormField label="Current CGPA" required error={errors.mentorCgpa?.message}>
        <Input placeholder="8.5" {...register("mentorCgpa")} error={!!errors.mentorCgpa} />
      </FormField>

      {/* JEE Rank */}
      <FormField label="JEE Advanced Rank (AIR)" required hint="Numbers only, e.g. 2341" error={errors.mentorJeeRank?.message}>
        <Input type="number" min={1} placeholder="2341" {...register("mentorJeeRank")} error={!!errors.mentorJeeRank} />
      </FormField>

      {/* JEE Rank text */}
      <FormField label="JEE Rank (text, optional)" hint='e.g. "AIR 2341"' error={errors.mentorJeeRankText?.message}>
        <Input placeholder="AIR 2341" {...register("mentorJeeRankText")} />
      </FormField>

      {/* Current year */}
      <FormField label="Current Year" required error={errors.mentorYear?.message} className="sm:col-span-2">
        <RadioGroup name="mentorYear" options={YEARS} error={errors.mentorYear?.message} />
      </FormField>

      {/* Prior experience */}
      <FormField label="Prior Mentoring / Teaching Experience?" required error={errors.mentorPriorExp?.message} className="sm:col-span-2">
        <RadioGroup name="mentorPriorExp" options={["Yes", "No"]} error={errors.mentorPriorExp?.message} />
      </FormField>

      {/* Experience details */}
      <FormField label="Experience Details (optional)" hint="What you taught, for how long" className="sm:col-span-2">
        <Textarea placeholder="e.g. Tutored 3 students in Physics for 6 months..." {...register("mentorExpDetails")} />
      </FormField>

      {/* Hours per week */}
      <FormField label="Hours You Can Commit Each Week" required hint="Minimum 20 hours per week required" error={errors.mentorHoursPerWeek?.message} className="sm:col-span-2">
        <RadioGroup name="mentorHoursPerWeek" options={HOURS} error={errors.mentorHoursPerWeek?.message} />
      </FormField>

      {/* Time slots */}
      <FormField label="Preferred Time Slots" required hint="Select all that apply" error={errors.mentorTimeSlots?.message} className="sm:col-span-2">
        <CheckboxGroup name="mentorTimeSlots" options={SLOTS} error={errors.mentorTimeSlots?.message} />
      </FormField>

      {/* Motivation */}
      <FormField label="Why do you want to mentor with JEEsociety?" required hint="Be specific. We read every answer." error={errors.mentorMotivation?.message} className="sm:col-span-2">
        <Textarea className="min-h-[120px]" placeholder="Tell us what drives you to mentor..." {...register("mentorMotivation")} />
      </FormField>

      {/* Scenario */}
      <FormField label="A mentee hasn't responded for 4 days. What do you do?" required hint="Walk through your first 48 hours." error={errors.mentorScenario?.message} className="sm:col-span-2">
        <Textarea className="min-h-[120px]" placeholder="Walk us through how you'd handle this..." {...register("mentorScenario")} />
      </FormField>

    </div>
  );
}
