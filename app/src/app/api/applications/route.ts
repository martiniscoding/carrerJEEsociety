import { NextResponse, type NextRequest } from "next/server";
import type { Prisma, ApplicationStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/admin-auth";
import { getAllJobRoles } from "@/lib/job-roles";

export async function GET(request: NextRequest) {
  const session = await requireAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get("page") ?? 1));
  const pageSize = Math.min(100, Math.max(1, Number(searchParams.get("pageSize") ?? 10)));
  const search = searchParams.get("search")?.trim();
  const role = searchParams.get("role");
  const status = searchParams.get("status");

  const where: Prisma.ApplicationWhereInput = {
    ...(role && role !== "ALL" ? { role } : {}),
    ...(status && status !== "ALL" ? { status: status as ApplicationStatus } : {}),
    ...(search
      ? {
          OR: [
            { name: { contains: search, mode: "insensitive" } },
            { email: { contains: search, mode: "insensitive" } },
            { phone: { contains: search, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [applications, total, roles] = await Promise.all([
    prisma.application.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.application.count({ where }),
    getAllJobRoles(),
  ]);

  const roleMap = new Map(roles.map((r) => [r.slug, r]));
  const applicationsWithRole = applications.map((app) => {
    const roleMeta = roleMap.get(app.role);
    return {
      ...app,
      roleTitle: roleMeta?.title ?? app.role,
      roleDepartment: roleMeta?.department ?? "Unknown",
    };
  });

  return NextResponse.json({
    applications: applicationsWithRole,
    total,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
  });
}
