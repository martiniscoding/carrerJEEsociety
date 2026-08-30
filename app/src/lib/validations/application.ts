import { z } from "zod";

const PHONE_REGEX = /^[+]?[\d\s-]{7,16}$/;

export const applicationSchema = z
  .object({
    // Personal information — kept intentionally minimal.
    name: z.string().trim().min(2, "Enter your full name").max(120),
    email: z.string().trim().email("Enter a valid email address"),
    phone: z.string().trim().regex(PHONE_REGEX, "Enter a valid phone number"),
    age: z
      .union([z.coerce.number().int().min(13, "Minimum age is 13").max(100), z.literal("")])
      .optional(),
    college: z.string().trim().max(160).optional(),

    // About
    about: z.string().trim().min(30, "Please write at least 30 characters").max(1000, "Maximum 1000 characters").optional().or(z.literal("")),

    // Role selection — validated against the live JobRole table server-side
    // in the submitApplication server action (roles are admin-managed, not
    // a fixed compile-time set).
    role: z.string().min(1, "Select a position to apply for"),

    // Files (URLs from UploadThing, attached after client-side upload)
    resumeUrl: z.string().url().optional().or(z.literal("")),
    iitCardUrl: z.string().url().optional().or(z.literal("")),

    // Mentor-specific fields
    mentorCity:         z.string().trim().min(1).max(100).optional().or(z.literal("")),
    mentorDob:          z.string().optional().or(z.literal("")),
    mentorYear:         z.string().optional().or(z.literal("")),
    mentorBranch:       z.string().trim().min(1).max(100).optional().or(z.literal("")),
    mentorJeeRank:      z.union([z.coerce.number().int().min(1), z.literal("")]).optional(),
    mentorJeeRankText:  z.string().trim().max(40).optional().or(z.literal("")),
    mentorCgpa:         z.string().trim().max(10).optional().or(z.literal("")),
    mentorPriorExp:     z.string().optional().or(z.literal("")),
    mentorExpDetails:   z.string().trim().max(1000).optional().or(z.literal("")),
    mentorHoursPerWeek: z.string().optional().or(z.literal("")),
    mentorTimeSlots:    z.string().optional().or(z.literal("")),
    mentorMotivation:   z.string().trim().max(2000).optional().or(z.literal("")),
    mentorScenario:     z.string().trim().max(2000).optional().or(z.literal("")),

    // Consent
    consent: z.boolean().refine((val) => val === true, {
      message: "You must certify that your information is correct",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.role === "mentor" && !data.iitCardUrl) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["iitCardUrl"], message: "IIT College ID Card is mandatory for Mentor applications" });
    }
    if (data.role === "mentor") {
      if (!data.mentorCity)         ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["mentorCity"],         message: "Required for mentor applications" });
      if (!data.mentorDob)          ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["mentorDob"],          message: "Required for mentor applications" });
      if (!data.mentorYear)         ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["mentorYear"],         message: "Select your current year" });
      if (!data.mentorBranch)       ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["mentorBranch"],       message: "Required for mentor applications" });
      if (!data.mentorJeeRank)      ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["mentorJeeRank"],      message: "Required for mentor applications" });
      if (!data.mentorCgpa)         ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["mentorCgpa"],         message: "Required for mentor applications" });
      if (!data.mentorPriorExp)     ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["mentorPriorExp"],     message: "Please select one" });
      if (!data.mentorHoursPerWeek) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["mentorHoursPerWeek"], message: "Please select one" });
      if (!data.mentorTimeSlots)    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["mentorTimeSlots"],    message: "Select at least one time slot" });
      if (!data.mentorMotivation || data.mentorMotivation.length < 40) ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["mentorMotivation"], message: "Please write at least 40 characters" });
      if (!data.mentorScenario || data.mentorScenario.length < 40)     ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["mentorScenario"],   message: "Please write at least 40 characters" });
    }
  });

export type ApplicationFormValues = z.infer<typeof applicationSchema>;

// Server-side payload — age coerced to number.
export const applicationServerSchema = applicationSchema.transform((data) => ({
  ...data,
  age: data.age === "" || data.age === undefined ? undefined : Number(data.age),
}));
