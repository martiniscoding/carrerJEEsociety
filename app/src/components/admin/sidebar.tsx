"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, ListChecks, Briefcase, LogOut, ExternalLink } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { cn, initials } from "@/lib/utils";
import { toast } from "sonner";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Applications", href: "/admin/applications", icon: ListChecks },
  { label: "Job Roles", href: "/admin/roles", icon: Briefcase },
];

export function Sidebar({ adminName, adminEmail }: { adminName: string; adminEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleSignOut = async () => {
    await authClient.signOut();
    toast.success("Signed out");
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border bg-surface/60 backdrop-blur-xl lg:flex">
      <div className="flex items-center gap-2 px-6 py-6">
        <Image src="/logo.png" alt="JEEsociety" width={36} height={36} className="rounded-xl shadow-glow" />
        <span className="font-display text-base font-bold text-foreground">
          JEEsociety <span className="block text-xs font-normal text-muted">Admin Panel</span>
        </span>
      </div>

      <nav className="flex-1 space-y-1 px-4">
        {NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors duration-200",
                active
                  ? "bg-brand-accent/15 text-foreground ring-1 ring-brand-accent/30"
                  : "text-muted hover:bg-black/5 hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition-colors duration-200 hover:bg-black/5 hover:text-foreground"
        >
          <ExternalLink className="h-4 w-4" />
          View Careers Page
        </a>
      </nav>

      <div className="border-t border-border p-4">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white">
            {initials(adminName)}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{adminName}</p>
            <p className="truncate text-xs text-muted">{adminEmail}</p>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-muted transition-colors duration-200 hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
