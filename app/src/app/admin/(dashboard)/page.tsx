import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { STATUS_COLORS, STATUS_LABELS } from "@/lib/constants";
import { getAllJobRoles } from "@/lib/job-roles";
import { formatRelativeTime } from "@/lib/utils";
import { StatsCards, type DashboardStats } from "@/components/admin/stats-cards";
import { StatusBreakdownChart, RoleBreakdownChart, TrendChart } from "@/components/admin/charts";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight } from "lucide-react";
import type { ApplicationStatus } from "@prisma/client";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const STATUS_CHART_COLORS: Record<ApplicationStatus, string> = {
  PENDING: "#FBBF24",
  REVIEWED: "#60A5FA",
  SHORTLISTED: "#A78BFA",
  REJECTED: "#A1A1AA",
  HIRED: "#34D399",
};

async function getDashboardData() {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const fourteenDaysAgo = new Date();
  fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 13);
  fourteenDaysAgo.setHours(0, 0, 0, 0);

  const [total, today, statusGroups, roleGroups, recent, trendRaw, roles] = await Promise.all([
    prisma.application.count(),
    prisma.application.count({ where: { createdAt: { gte: startOfToday } } }),
    prisma.application.groupBy({ by: ["status"], _count: { status: true } }),
    prisma.application.groupBy({ by: ["role"], _count: { role: true } }),
    prisma.application.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.application.findMany({
      where: { createdAt: { gte: fourteenDaysAgo } },
      select: { createdAt: true },
    }),
    getAllJobRoles(),
  ]);

  const roleMap = new Map(roles.map((r) => [r.slug, r]));

  const statusCount = (status: ApplicationStatus) =>
    statusGroups.find((g) => g.status === status)?._count.status ?? 0;

  const stats: DashboardStats = {
    total,
    today,
    pending: statusCount("PENDING"),
    reviewed: statusCount("REVIEWED"),
    shortlisted: statusCount("SHORTLISTED"),
    rejected: statusCount("REJECTED"),
    hired: statusCount("HIRED"),
  };

  const statusData = (Object.keys(STATUS_LABELS) as ApplicationStatus[]).map((status) => ({
    name: STATUS_LABELS[status],
    value: statusCount(status),
    color: STATUS_CHART_COLORS[status],
  }));

  // Union of currently known roles and any role slugs found on applications
  // (covers roles deleted outside the app's normal delete-guard flow).
  const roleSlugs = new Set([...roles.map((r) => r.slug), ...roleGroups.map((g) => g.role)]);
  const roleData = Array.from(roleSlugs)
    .map((slug) => ({
      name: roleMap.get(slug)?.title ?? slug,
      value: roleGroups.find((g) => g.role === slug)?._count.role ?? 0,
    }))
    .sort((a, b) => b.value - a.value);

  const trendBuckets = new Map<string, number>();
  for (let i = 0; i < 14; i++) {
    const d = new Date(fourteenDaysAgo);
    d.setDate(d.getDate() + i);
    trendBuckets.set(d.toISOString().slice(0, 10), 0);
  }
  for (const row of trendRaw) {
    const key = row.createdAt.toISOString().slice(0, 10);
    if (trendBuckets.has(key)) trendBuckets.set(key, (trendBuckets.get(key) ?? 0) + 1);
  }
  const trendData = Array.from(trendBuckets.entries()).map(([date, count]) => ({
    date: new Date(date).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
    count,
  }));

  const recentWithRole = recent.map((app) => ({
    ...app,
    roleTitle: roleMap.get(app.role)?.title ?? app.role,
  }));

  return { stats, statusData, roleData, trendData, recent: recentWithRole };
}

export default async function AdminDashboardPage() {
  const { stats, statusData, roleData, trendData, recent } = await getDashboardData();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">Overview of all recruitment activity.</p>
      </div>

      <StatsCards stats={stats} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <TrendChart data={trendData} />
        <StatusBreakdownChart data={statusData} />
      </div>

      <RoleBreakdownChart data={roleData} />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0">
          <CardTitle>Recent Applications</CardTitle>
          <Link
            href="/admin/applications"
            className="inline-flex items-center gap-1 text-sm font-medium text-brand-accent hover:underline"
          >
            View all
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </CardHeader>
        <CardContent>
          {recent.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">No applications yet.</p>
          ) : (
            <div className="flex flex-col divide-y divide-border">
              {recent.map((app) => (
                <Link
                  key={app.id}
                  href={`/admin/applications?id=${app.id}`}
                  className="flex items-center justify-between gap-4 py-3.5 transition-colors hover:bg-black/[0.03] -mx-2 px-2 rounded-lg"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-foreground">{app.name}</p>
                    <p className="truncate text-xs text-muted">
                      {app.roleTitle} · {formatRelativeTime(app.createdAt)}
                    </p>
                  </div>
                  <Badge className={STATUS_COLORS[app.status]}>{STATUS_LABELS[app.status]}</Badge>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
