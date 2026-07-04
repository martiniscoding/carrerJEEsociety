"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileText,
  IdCard,
  Search,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import type { Application, ApplicationStatus, JobRole } from "@prisma/client";
import { STATUS_COLORS, STATUS_LABELS } from "@/lib/constants";
import { formatDate, initials } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { ApplicationDrawer } from "@/components/admin/application-drawer";

const STATUS_FILTERS = ["ALL", "PENDING", "REVIEWED", "SHORTLISTED", "REJECTED", "HIRED"];
const PAGE_SIZE = 10;

type ApplicationRow = Application & { roleTitle: string; roleDepartment: string };

interface ApplicationsResponse {
  applications: ApplicationRow[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export function ApplicationsTable() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [data, setData] = useState<ApplicationsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [roles, setRoles] = useState<JobRole[]>([]);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("ALL");
  const [status, setStatus] = useState("ALL");
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(searchParams.get("id"));
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/job-roles")
      .then((res) => res.json())
      .then((json) => setRoles(json.roles ?? []))
      .catch(() => toast.error("Failed to load roles"));
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [searchInput]);

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({
      page: String(page),
      pageSize: String(PAGE_SIZE),
      ...(search ? { search } : {}),
      ...(role !== "ALL" ? { role } : {}),
      ...(status !== "ALL" ? { status } : {}),
    });

    try {
      const res = await fetch(`/api/applications?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to load applications");
      const json: ApplicationsResponse = await res.json();
      setData(json);
    } catch {
      toast.error("Failed to load applications");
    } finally {
      setLoading(false);
    }
  }, [page, search, role, status]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const exportUrl = useMemo(() => {
    const params = new URLSearchParams({
      ...(search ? { search } : {}),
      ...(role !== "ALL" ? { role } : {}),
      ...(status !== "ALL" ? { status } : {}),
    });
    return `/api/applications/export?${params.toString()}`;
  }, [search, role, status]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    const res = await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) {
      toast.success("Status updated");
      fetchApplications();
    } else {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id: string) => {
    if (pendingDeleteId !== id) {
      setPendingDeleteId(id);
      setTimeout(() => setPendingDeleteId((cur) => (cur === id ? null : cur)), 3000);
      return;
    }
    setPendingDeleteId(null);
    const res = await fetch(`/api/applications/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Application deleted");
      fetchApplications();
    } else {
      toast.error("Failed to delete application");
    }
  };

  const openDrawer = (id: string) => {
    setSelectedId(id);
    router.replace(`/admin/applications?id=${id}`, { scroll: false });
  };

  const closeDrawer = () => {
    setSelectedId(null);
    router.replace("/admin/applications", { scroll: false });
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input
            placeholder="Search name, email, phone..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="pl-11"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Select value={role} onValueChange={(v) => { setRole(v); setPage(1); }}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Roles" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">All Roles</SelectItem>
              {roles.map((r) => (
                <SelectItem key={r.id} value={r.slug}>
                  {r.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={status} onValueChange={(v) => { setStatus(v); setPage(1); }}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_FILTERS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s === "ALL" ? "All Statuses" : STATUS_LABELS[s as ApplicationStatus]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="outline" size="sm" asChild>
            <a href={exportUrl} download>
              <Download className="h-4 w-4" />
              Export CSV
            </a>
          </Button>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-surface/60 backdrop-blur-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs uppercase tracking-wide text-muted">
                <th className="px-5 py-4 font-medium">Applicant</th>
                <th className="px-5 py-4 font-medium">Role</th>
                <th className="px-5 py-4 font-medium hidden lg:table-cell">Phone</th>
                <th className="px-5 py-4 font-medium hidden md:table-cell">Applied</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    <td colSpan={6} className="px-5 py-4">
                      <Skeleton className="h-10 w-full" />
                    </td>
                  </tr>
                ))
              ) : data && data.applications.length > 0 ? (
                data.applications.map((app) => {
                  return (
                    <tr key={app.id} className="transition-colors hover:bg-black/[0.03]">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white">
                            {initials(app.name)}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate font-medium text-foreground">{app.name}</p>
                            <p className="truncate text-xs text-muted">{app.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-foreground/90">{app.roleTitle}</p>
                        <p className="text-xs text-muted">{app.roleDepartment}</p>
                      </td>
                      <td className="px-5 py-4 hidden text-foreground/80 lg:table-cell">{app.phone}</td>
                      <td className="px-5 py-4 hidden text-foreground/80 md:table-cell">
                        {formatDate(app.createdAt)}
                      </td>
                      <td className="px-5 py-4">
                        <Select value={app.status} onValueChange={(v) => handleStatusChange(app.id, v)}>
                          <SelectTrigger className="h-9 w-[140px] text-xs">
                            <Badge className={STATUS_COLORS[app.status]}>{STATUS_LABELS[app.status]}</Badge>
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(STATUS_LABELS).map(([value, label]) => (
                              <SelectItem key={value} value={value}>
                                {label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openDrawer(app.id)}
                            className="rounded-lg p-2 text-muted transition-colors hover:bg-black/8 hover:text-foreground"
                            aria-label="View application"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          {app.resumeUrl && (
                            <a
                              href={app.resumeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-lg p-2 text-muted transition-colors hover:bg-black/8 hover:text-foreground"
                              aria-label="Download resume"
                            >
                              <FileText className="h-4 w-4" />
                            </a>
                          )}
                          {app.iitCardUrl && (
                            <a
                              href={app.iitCardUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="rounded-lg p-2 text-muted transition-colors hover:bg-black/8 hover:text-foreground"
                              aria-label="Download IIT card"
                            >
                              <IdCard className="h-4 w-4" />
                            </a>
                          )}
                          <button
                            onClick={() => handleDelete(app.id)}
                            className={`rounded-lg p-2 transition-colors ${
                              pendingDeleteId === app.id
                                ? "bg-red-500/20 text-red-400"
                                : "text-muted hover:bg-red-500/10 hover:text-red-400"
                            }`}
                            aria-label={pendingDeleteId === app.id ? "Confirm delete" : "Delete application"}
                            title={pendingDeleteId === app.id ? "Click again to confirm" : "Delete"}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <p className="text-sm text-muted">No applications found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {data && data.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-border px-5 py-4">
            <p className="text-xs text-muted">
              Page {data.page} of {data.totalPages} · {data.total} total
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= data.totalPages}
                onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      <ApplicationDrawer
        applicationId={selectedId}
        onClose={closeDrawer}
        onMutate={fetchApplications}
      />
    </div>
  );
}
