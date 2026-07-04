"use server";

import { prisma } from "@/lib/prisma";
import { applicationSchema, applicationServerSchema } from "@/lib/validations/application";
import { getEmailQueue } from "@/lib/queue";

export interface SubmitApplicationResult {
  success: boolean;
  applicationId?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}

export async function submitApplication(raw: unknown): Promise<SubmitApplicationResult> {
  const parsed = applicationSchema.safeParse(raw);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { success: false, error: "Please fix the highlighted fields.", fieldErrors };
  }

  const data = applicationServerSchema.parse(raw);

  // Roles are admin-managed, not a compile-time enum, so re-validate the
  // submitted slug actually exists and is still accepting applications.
  const jobRole = await prisma.jobRole.findUnique({ where: { slug: data.role } });
  if (!jobRole || !jobRole.active) {
    return {
      success: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: { role: "This position is no longer accepting applications." },
    };
  }

  if (jobRole.slug === "mentor" && !data.iitCardUrl) {
    return {
      success: false,
      error: "Please fix the highlighted fields.",
      fieldErrors: { iitCardUrl: "IIT College ID Card is mandatory for Mentor applications" },
    };
  }

  try {
    const application = await prisma.application.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        age: data.age,
        college: data.college || null,
        role: data.role,
        about: data.about || null,
        resumeUrl: data.resumeUrl || null,
        iitCardUrl: data.iitCardUrl || null,
      },
    });

    try {
      console.log(`[queue] adding application job for ${data.name} (${data.email}) - role: ${jobRole.title}`);
      await getEmailQueue().add("application", { name: data.name, jobTitle: jobRole.title, email: data.email });
      console.log(`[queue] application job added successfully for ${data.name}`);
    } catch (err) {
      console.error("[queue] application enqueue failed:", err);
    }

    return { success: true, applicationId: application.id };
  } catch (err) {
    console.error("[submitApplication] failed:", err);
    return { success: false, error: "Something went wrong submitting your application. Please try again." };
  }
}
