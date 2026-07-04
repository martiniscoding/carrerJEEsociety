import { NextResponse, type NextRequest } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/admin-auth";
import { jobRoleSchema } from "@/lib/validations/job-role";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const roles = await prisma.jobRole.findMany({ orderBy: { order: "asc" } });
  return NextResponse.json({ roles });
}

export async function POST(request: NextRequest) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const parsed = jobRoleSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid payload", fieldErrors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  try {
    const role = await prisma.jobRole.create({ data: parsed.data });
    return NextResponse.json({ role }, { status: 201 });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return NextResponse.json(
        { error: "A role with this slug already exists. Choose a different slug." },
        { status: 409 }
      );
    }
    console.error("[job-roles] create failed:", err);
    return NextResponse.json({ error: "Failed to create role" }, { status: 500 });
  }
}
