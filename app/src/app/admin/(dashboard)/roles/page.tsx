import type { Metadata } from "next";
import { RolesManager } from "@/components/admin/roles-manager";

export const metadata: Metadata = {
  title: "Job Roles",
  robots: { index: false, follow: false },
};

export default function AdminRolesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">Job Roles</h1>
        <p className="mt-1 text-sm text-muted">
          Add, edit or remove positions. Changes reflect on the careers page and apply form immediately.
        </p>
      </div>

      <RolesManager />
    </div>
  );
}
