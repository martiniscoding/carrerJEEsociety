import { NextResponse, type NextRequest } from "next/server";
import type { Prisma, ApplicationStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdminSession } from "@/lib/admin-auth";
import { toCsvValue, formatDate } from "@/lib/utils";
import { getAllJobRoles } from "@/lib/job-roles";

const COLUMNS = [
  "Name",
  "Email",
  "Phone",
  "Age",
  "College",
  "Role",
  "Department",
  "Status",
  "Applied Date",
  "Resume URL",
  "IIT Card URL",
] as const;

export async function GET(request: NextRequest) {
  const session = await requireAdminSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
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

  const [applications, roles] = await Promise.all([
    prisma.application.findMany({ where, orderBy: { createdAt: "desc" } }),
    getAllJobRoles(),
  ]);
  const roleMap = new Map(roles.map((r) => [r.slug, r]));

  const rows = applications.map((app) => {
    const roleMeta = roleMap.get(app.role);
    return [
      app.name,
      app.email,
      app.phone,
      app.age ?? "",
      app.college ?? "",
      roleMeta?.title ?? app.role,
      roleMeta?.department ?? "",
      app.status,
      formatDate(app.createdAt, true),
      app.resumeUrl ?? "",
      app.iitCardUrl ?? "",
    ]
      .map(toCsvValue)
      .join(",");
  });

  const csv = [COLUMNS.join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="jeesociety-applications-${Date.now()}.csv"`,
    },
  });
}
