"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ExternalLink, FileText, IdCard, Mail, Phone, Save, Trash2, GraduationCap } from "lucide-react";
import type { Application, JobRole } from "@prisma/client";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { STATUS_COLORS, STATUS_LABELS, EMPLOYMENT_TYPE_LABELS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

type ApplicationWithRole = Application & { jobRole: JobRole | null };

interface ApplicationDrawerProps {
  applicationId: string | null;
  onClose: () => void;
  onMutate: () => void;
}

export function ApplicationDrawer({ applicationId, onClose, onMutate }: ApplicationDrawerProps) {
  const router = useRouter();
  const [application, setApplication] = useState<ApplicationWithRole | null>(null);
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!applicationId) {
      setApplication(null);
      return;
    }
    setLoading(true);
    setConfirmDelete(false);
    fetch(`/api/applications/${applicationId}`)
      .then((res) => res.json())
      .then((json) => {
        setApplication(json.application);
        setNotes(json.application?.notes ?? "");
      })
      .catch(() => toast.error("Failed to load application"))
      .finally(() => setLoading(false));
  }, [applicationId]);

  const updateStatus = async (status: string) => {
    if (!application) return;
    const res = await fetch(`/api/applications/${application.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const json = await res.json();
      setApplication(json.application);
      toast.success("Status updated");
      onMutate();
    } else {
      toast.error("Failed to update status");
    }
  };

  const saveNotes = async () => {
    if (!application) return;
    setSavingNotes(true);
    const res = await fetch(`/api/applications/${application.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notes }),
    });
    setSavingNotes(false);
    if (res.ok) {
      toast.success("Notes saved");
    } else {
      toast.error("Failed to save notes");
    }
  };

  const handleDelete = async () => {
    if (!application) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
      return;
    }
    const res = await fetch(`/api/applications/${application.id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Application deleted");
      onMutate();
      onClose();
      router.replace("/admin/applications", { scroll: false });
    } else {
      toast.error("Failed to delete application");
    }
  };

  const roleMeta = application?.jobRole;

  return (
    <Sheet open={!!applicationId} onOpenChange={(open) => !open && onClose()}>
      <SheetContent>
        {loading || !application ? (
          <div className="space-y-4 p-6">
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        ) : (
          <>
            <SheetHeader>
              <SheetTitle>{application.name}</SheetTitle>
              <SheetDescription>
                Applied for {roleMeta?.title ?? application.role} · {formatDate(application.createdAt, true)}
              </SheetDescription>
              <div className="mt-3 flex items-center gap-3">
                <Select value={application.status} onValueChange={updateStatus}>
                  <SelectTrigger className="h-9 w-[160px] text-xs">
                    <Badge className={STATUS_COLORS[application.status]}>
                      {STATUS_LABELS[application.status]}
                    </Badge>
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(STATUS_LABELS).map(([value, label]) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {roleMeta && <Badge variant="outline">{EMPLOYMENT_TYPE_LABELS[roleMeta.employmentType]}</Badge>}
              </div>
            </SheetHeader>

            <div className="flex flex-col gap-6 p-6">
              <Section title="Contact">
                <InfoRow icon={Mail} label="Email" value={application.email} href={`mailto:${application.email}`} />
                <InfoRow icon={Phone} label="Phone" value={application.phone} href={`tel:${application.phone}`} />
                {application.age && <InfoRow label="Age" value={String(application.age)} />}
                {application.college && <InfoRow icon={GraduationCap} label="College" value={application.college} />}
              </Section>

              {application.about && (
                <Section title="About">
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/80">{application.about}</p>
                </Section>
              )}

              <Section title="Files">
                <div className="flex flex-wrap gap-3">
                  {application.resumeUrl ? (
                    <a
                      href={application.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-border bg-surface-light/60 px-4 py-3 text-sm text-foreground transition-colors hover:border-brand-accent/40"
                    >
                      <FileText className="h-4 w-4 text-brand-accent" />
                      View Resume
                      <ExternalLink className="h-3 w-3 text-muted" />
                    </a>
                  ) : (
                    <p className="text-sm text-muted">No resume uploaded</p>
                  )}
                  {application.iitCardUrl && (
                    <a
                      href={application.iitCardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-border bg-surface-light/60 px-4 py-3 text-sm text-foreground transition-colors hover:border-brand-accent/40"
                    >
                      <IdCard className="h-4 w-4 text-brand-accent" />
                      View IIT ID Card
                      <ExternalLink className="h-3 w-3 text-muted" />
                    </a>
                  )}
                </div>
              </Section>

              <Section title="Admin Notes">
                <Textarea
                  placeholder="Internal notes about this candidate..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[100px]"
                />
                <Button size="sm" variant="outline" onClick={saveNotes} loading={savingNotes} className="mt-2">
                  <Save className="h-3.5 w-3.5" />
                  Save Notes
                </Button>
              </Section>

              <div className="border-t border-border pt-5">
                <Button
                  variant="outline"
                  onClick={handleDelete}
                  className={confirmDelete ? "border-red-500 text-red-400" : "text-red-400"}
                >
                  <Trash2 className="h-4 w-4" />
                  {confirmDelete ? "Click again to confirm delete" : "Delete Application"}
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted">{title}</h3>
      <div className="flex flex-col gap-2.5">{children}</div>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon?: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <div className="flex items-start gap-2.5 text-sm">
      {Icon && <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted" />}
      <span className="text-muted">{label}:</span>
      <span className="break-all text-foreground/90">{value}</span>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="transition-colors hover:text-brand-accent"
      >
        {content}
      </a>
    );
  }

  return content;
}
