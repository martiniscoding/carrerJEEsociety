import { NextResponse, type NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/admin-auth";
import { jobRoleSchema } from "@/lib/validations/job-role";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const body = await request.json();
  const parsed = jobRoleSchema.partial().safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid payload", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  try {
    const role = await prisma.jobRole.update({ where: { id }, data: parsed.data });
    return NextResponse.json({ role });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2002") {
        return NextResponse.json(
          { error: "A role with this slug already exists. Choose a different slug." },
          { status: 409 }
        );
      }
      if (err.code === "P2025") {
        return NextResponse.json({ error: "Role not found" }, { status: 404 });
      }
    }
    console.error("[job-roles] update failed:", err);
    return NextResponse.json({ error: "Failed to update role" }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: RouteParams) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;

  const role = await prisma.jobRole.findUnique({ where: { id } });
  if (!role) {
    return NextResponse.json({ error: "Role not found" }, { status: 404 });
  }

  const applicationCount = await prisma.application.count({ where: { role: role.slug } });
  if (applicationCount > 0) {
    return NextResponse.json(
      {
        error: `Cannot delete — ${applicationCount} application${applicationCount === 1 ? "" : "s"} ${applicationCount === 1 ? "references" : "reference"} this role. Deactivate it instead to hide it from the site.`,
      },
      { status: 409 }
    );
  }

  await prisma.jobRole.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
