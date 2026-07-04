import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { Sidebar } from "@/components/admin/sidebar";
import { MobileTopbar } from "@/components/admin/mobile-topbar";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar adminName={session.user.name} adminEmail={session.user.email} />
      <div className="lg:pl-64">
        <MobileTopbar />
        <main className="px-4 py-8 sm:px-8 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
