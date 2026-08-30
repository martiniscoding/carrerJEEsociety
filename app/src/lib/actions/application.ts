"use server";

import { prisma } from "@/lib/prisma";
import { applicationSchema, applicationServerSchema } from "@/lib/validations/application";
import { getResend } from "@/lib/resend";
import { applicationReceivedHtml } from "@/lib/emails/templates";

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
        mentorCity:         data.mentorCity         || null,
        mentorDob:          data.mentorDob          || null,
        mentorYear:         data.mentorYear         || null,
        mentorBranch:       data.mentorBranch       || null,
        mentorJeeRank:      data.mentorJeeRank ? Number(data.mentorJeeRank) : null,
        mentorJeeRankText:  data.mentorJeeRankText  || null,
        mentorCgpa:         data.mentorCgpa         || null,
        mentorPriorExp:     data.mentorPriorExp     || null,
        mentorExpDetails:   data.mentorExpDetails   || null,
        mentorHoursPerWeek: data.mentorHoursPerWeek || null,
        mentorTimeSlots:    data.mentorTimeSlots    || null,
        mentorMotivation:   data.mentorMotivation   || null,
        mentorScenario:     data.mentorScenario     || null,
      },
    });

    try {
      await getResend().emails.send({
        from: "JEE Society <noreply@jeesociety.in>",
        to: data.email,
        subject: `We received your application for ${jobRole.title} — JEEsociety`,
        html: applicationReceivedHtml({ name: data.name, jobTitle: jobRole.title, email: data.email }),
      });
    } catch (err) {
      console.error("[email] application email failed:", err);
    }

    return { success: true, applicationId: application.id };
  } catch (err) {
    console.error("[submitApplication] failed:", err);
    return { success: false, error: "Something went wrong submitting your application. Please try again." };
  }
}
