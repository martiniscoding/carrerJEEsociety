import { z } from "zod";
import { EmploymentType } from "@prisma/client";
import { ICON_NAMES } from "@/lib/icon-map";

export const jobRoleSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(120),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required")
    .max(120)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, numbers and hyphens only"),
  department: z.string().trim().min(2, "Department is required").max(120),
  employmentType: z.nativeEnum(EmploymentType),
  description: z.string().trim().min(20, "Write at least 20 characters").max(2000),
  icon: z.enum(ICON_NAMES),
  active: z.boolean().default(true),
  order: z.coerce.number().int().min(0).default(0),
});

export type JobRoleFormValues = z.infer<typeof jobRoleSchema>;
