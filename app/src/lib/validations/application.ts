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

    // Consent
    consent: z.boolean().refine((val) => val === true, {
      message: "You must certify that your information is correct",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.role === "mentor" && !data.iitCardUrl) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["iitCardUrl"],
        message: "IIT College ID Card is mandatory for Mentor applications",
      });
    }
  });

export type ApplicationFormValues = z.infer<typeof applicationSchema>;

// Server-side payload — age coerced to number.
export const applicationServerSchema = applicationSchema.transform((data) => ({
  ...data,
  age: data.age === "" || data.age === undefined ? undefined : Number(data.age),
}));
