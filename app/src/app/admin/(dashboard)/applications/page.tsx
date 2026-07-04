import type { Metadata } from "next";
import { Suspense } from "react";
import { ApplicationsTable } from "@/components/admin/applications-table";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Applications",
  robots: { index: false, follow: false },
};

export default function AdminApplicationsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground sm:text-3xl">Applications</h1>
        <p className="mt-1 text-sm text-muted">Search, filter and manage every application.</p>
      </div>

      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <ApplicationsTable />
      </Suspense>
    </div>
  );
}
