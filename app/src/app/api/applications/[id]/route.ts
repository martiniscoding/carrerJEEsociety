import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/admin-auth";
import { getJobRoleBySlug } from "@/lib/job-roles";
import { getEmailQueue } from "@/lib/queue";

const patchSchema = z.object({
  status: z.enum(["PENDING", "REVIEWED", "SHORTLISTED", "REJECTED", "HIRED"]).optional(),
  notes: z.string().max(4000).optional(),
});

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_request: NextRequest, { params }: RouteParams) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const application = await prisma.application.findUnique({ where: { id } });

  if (!application) {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }

  const jobRole = await getJobRoleBySlug(application.role);

  return NextResponse.json({ application: { ...application, jobRole } });
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await request.json();
  const parsed = patchSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  try {
    const application = await prisma.application.update({
      where: { id },
      data: parsed.data,
    });
    const jobRole = await getJobRoleBySlug(application.role);

    // Enqueue email when HR makes a final decision.
    const newStatus = parsed.data.status;
    if (newStatus === "HIRED" || newStatus === "REJECTED") {
      const jobName = newStatus === "HIRED" ? "accepted" : "rejected";
      console.log(`[queue] adding ${jobName} job for ${application.name} (${application.email}) - role: ${jobRole?.title ?? application.role}`);
      void getEmailQueue()
        .add(jobName, {
          name: application.name,
          jobTitle: jobRole?.title ?? application.role,
          email: application.email,
        })
        .then(() => console.log(`[queue] ${jobName} job added successfully for ${application.name}`))
        .catch((err) => console.error(`[queue] ${jobName} enqueue failed:`, err));
    }

    return NextResponse.json({ application: { ...application, jobRole } });
  } catch {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  try {
    await prisma.application.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Application not found" }, { status: 404 });
  }
}
