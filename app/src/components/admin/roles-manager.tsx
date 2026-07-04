"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import type { JobRole } from "@prisma/client";
import { ArrowDown, ArrowUp, Briefcase, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ICON_MAP } from "@/lib/icon-map";
import { EMPLOYMENT_TYPE_LABELS } from "@/lib/constants";
import { RoleFormDialog } from "@/components/admin/role-form-dialog";

export function RolesManager() {
  const [roles, setRoles] = useState<JobRole[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingRole, setEditingRole] = useState<JobRole | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const fetchRoles = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/job-roles");
      const json = await res.json();
      setRoles(json.roles ?? []);
    } catch {
      toast.error("Failed to load roles");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRoles();
  }, [fetchRoles]);

  const openCreate = () => {
    setEditingRole(null);
    setDialogOpen(true);
  };

  const openEdit = (role: JobRole) => {
    setEditingRole(role);
    setDialogOpen(true);
  };

  const toggleActive = async (role: JobRole) => {
    const res = await fetch(`/api/job-roles/${role.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !role.active }),
    });
    if (res.ok) {
      toast.success(role.active ? "Role deactivated" : "Role activated");
      fetchRoles();
    } else {
      toast.error("Failed to update role");
    }
  };

  const move = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= roles.length) return;
    const a = roles[index]!;
    const b = roles[target]!;

    await Promise.all([
      fetch(`/api/job-roles/${a.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: b.order }),
      }),
      fetch(`/api/job-roles/${b.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: a.order }),
      }),
    ]);
    fetchRoles();
  };

  const handleDelete = async (role: JobRole) => {
    if (pendingDeleteId !== role.id) {
      setPendingDeleteId(role.id);
      setTimeout(() => setPendingDeleteId((cur) => (cur === role.id ? null : cur)), 3000);
      return;
    }
    setPendingDeleteId(null);
    const res = await fetch(`/api/job-roles/${role.id}`, { method: "DELETE" });
    const json = await res.json();
    if (res.ok) {
      toast.success("Role deleted");
      fetchRoles();
    } else {
      toast.error(json.error ?? "Failed to delete role");
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-end">
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add Job Role
        </Button>
      </div>

      <div className="flex flex-col gap-3">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 w-full rounded-2xl" />)
        ) : roles.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface/60 py-16 text-center">
            <Briefcase className="h-8 w-8 text-muted" />
            <p className="text-sm text-muted">No job roles yet — add your first one.</p>
          </div>
        ) : (
          roles.map((role, i) => {
            const Icon = ICON_MAP[role.icon] ?? Briefcase;
            return (
              <div
                key={role.id}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-surface/60 p-5 backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient/15 ring-1 ring-brand-accent/30">
                    <Icon className="h-5 w-5 text-brand-accent" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-foreground">{role.title}</p>
                      <Badge variant={role.active ? "default" : "muted"}>
                        {role.active ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted">
                      {role.department} · {EMPLOYMENT_TYPE_LABELS[role.employmentType]} · /{role.slug}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-1">
                  <button
                    onClick={() => move(i, -1)}
                    disabled={i === 0}
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-black/8 hover:text-foreground disabled:opacity-30"
                    aria-label="Move up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => move(i, 1)}
                    disabled={i === roles.length - 1}
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-black/8 hover:text-foreground disabled:opacity-30"
                    aria-label="Move down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <Button variant="outline" size="sm" onClick={() => toggleActive(role)}>
                    {role.active ? "Deactivate" : "Activate"}
                  </Button>
                  <button
                    onClick={() => openEdit(role)}
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-black/8 hover:text-foreground"
                    aria-label="Edit role"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(role)}
                    className={`rounded-lg p-2 transition-colors ${
                      pendingDeleteId === role.id
                        ? "bg-red-500/20 text-red-400"
                        : "text-muted hover:bg-red-500/10 hover:text-red-400"
                    }`}
                    aria-label={pendingDeleteId === role.id ? "Confirm delete" : "Delete role"}
                    title={pendingDeleteId === role.id ? "Click again to confirm" : "Delete"}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <RoleFormDialog open={dialogOpen} onOpenChange={setDialogOpen} role={editingRole} onSaved={fetchRoles} />
    </div>
  );
}
