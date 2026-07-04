"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import type { JobRole } from "@prisma/client";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { jobRoleSchema } from "@/lib/validations/job-role";
import { EMPLOYMENT_TYPE_LABELS, EMPLOYMENT_TYPE_OPTIONS } from "@/lib/constants";
import { ICON_MAP, ICON_NAMES } from "@/lib/icon-map";
import { slugify } from "@/lib/utils";

const formSchema = jobRoleSchema.omit({ order: true });
type FormValues = z.infer<typeof formSchema>;

interface RoleFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  role?: JobRole | null;
  onSaved: () => void;
}

export function RoleFormDialog({ open, onOpenChange, role, onSaved }: RoleFormDialogProps) {
  const isEditing = !!role;
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      slug: "",
      department: "",
      employmentType: "FULL_TIME",
      description: "",
      icon: "Briefcase",
      active: true,
    },
  });

  useEffect(() => {
    if (open) {
      reset(
        role
          ? {
              title: role.title,
              slug: role.slug,
              department: role.department,
              employmentType: role.employmentType,
              description: role.description,
              icon: role.icon,
              active: role.active,
            }
          : {
              title: "",
              slug: "",
              department: "",
              employmentType: "FULL_TIME",
              description: "",
              icon: "Briefcase",
              active: true,
            }
      );
    }
  }, [open, role, reset]);

  const title = watch("title");
  const icon = watch("icon");
  const SelectedIcon = ICON_MAP[icon];

  // Only auto-sync the slug from the title for *new* roles — editing the
  // slug of an existing role would orphan its link to past applications
  // (Application.role stores the slug string, not a hard foreign key).
  useEffect(() => {
    if (!isEditing) {
      setValue("slug", slugify(title || ""), { shouldValidate: false });
    }
  }, [title, isEditing, setValue]);

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      const res = await fetch(isEditing ? `/api/job-roles/${role!.id}` : "/api/job-roles", {
        method: isEditing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();

      if (!res.ok) {
        toast.error(json.error ?? "Failed to save role");
        return;
      }

      toast.success(isEditing ? "Role updated" : "Role created");
      onOpenChange(false);
      onSaved();
    } catch {
      toast.error("Failed to save role");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Role" : "Add Job Role"}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Changes reflect on the careers page and apply form immediately."
              : "New roles appear on the careers page and apply form as soon as you save."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="title" required>
                Title
              </Label>
              <Input id="title" placeholder="Product Manager" {...register("title")} error={!!errors.title} />
              {errors.title && <p className="text-xs text-red-400">{errors.title.message}</p>}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="slug" required>
                Slug
              </Label>
              <Input
                id="slug"
                placeholder="product-manager"
                disabled={isEditing}
                {...register("slug")}
                error={!!errors.slug}
              />
              {errors.slug ? (
                <p className="text-xs text-red-400">{errors.slug.message}</p>
              ) : isEditing ? (
                <p className="text-xs text-muted">Locked after creation to keep past applications linked.</p>
              ) : (
                <p className="text-xs text-muted">Used in the apply URL — auto-generated from title.</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="department" required>
                Department
              </Label>
              <Input
                id="department"
                placeholder="Engineering"
                {...register("department")}
                error={!!errors.department}
              />
              {errors.department && <p className="text-xs text-red-400">{errors.department.message}</p>}
            </div>

            <div className="flex flex-col gap-2">
              <Label required>Employment Type</Label>
              <Select
                value={watch("employmentType")}
                onValueChange={(v) => setValue("employmentType", v as FormValues["employmentType"], { shouldValidate: true })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {EMPLOYMENT_TYPE_OPTIONS.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {EMPLOYMENT_TYPE_LABELS[opt]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="description" required>
              Description
            </Label>
            <Textarea
              id="description"
              placeholder="What will this person actually do?"
              {...register("description")}
              error={!!errors.description}
            />
            {errors.description && <p className="text-xs text-red-400">{errors.description.message}</p>}
          </div>

          <div className="flex flex-col gap-2">
            <Label required>Icon</Label>
            <Select value={icon} onValueChange={(v) => setValue("icon", v, { shouldValidate: true })}>
              <SelectTrigger>
                <div className="flex items-center gap-2">
                  {SelectedIcon && <SelectedIcon className="h-4 w-4 text-brand-accent" />}
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent>
                {ICON_NAMES.map((name) => {
                  const IconComp = ICON_MAP[name];
                  return (
                    <SelectItem key={name} value={name}>
                      <span className="flex items-center gap-2">
                        {IconComp && <IconComp className="h-4 w-4" />}
                        {name}
                      </span>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-border bg-surface-light/40 p-4">
            <Checkbox
              id="active"
              checked={watch("active")}
              onCheckedChange={(checked) => setValue("active", checked === true)}
            />
            <label htmlFor="active" className="cursor-pointer text-sm text-foreground/80">
              Active — visible on the careers page and selectable in the apply form
            </label>
          </div>

          <div className="mt-2 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={submitting}>
              {isEditing ? "Save Changes" : "Create Role"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
