"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, LayoutDashboard, ListChecks, Briefcase, LogOut, ExternalLink } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Applications", href: "/admin/applications", icon: ListChecks },
  { label: "Job Roles", href: "/admin/roles", icon: Briefcase },
];

export function MobileTopbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleSignOut = async () => {
    await authClient.signOut();
    toast.success("Signed out");
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-surface/80 px-4 py-3 backdrop-blur-xl lg:hidden">
      <Link href="/admin" className="flex items-center gap-2">
        <Image src="/logo.png" alt="JEEsociety" width={32} height={32} className="rounded-lg" />
        <span className="font-display text-sm font-bold text-foreground">Admin Panel</span>
      </Link>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <button className="rounded-lg p-2 text-foreground hover:bg-black/8" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </SheetTrigger>
        <SheetContent className="max-w-xs">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col gap-1 p-4">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium",
                    active ? "bg-brand-accent/15 text-foreground" : "text-muted hover:bg-black/5 hover:text-foreground"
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
              className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-muted hover:bg-black/5 hover:text-foreground"
            >
              <ExternalLink className="h-4 w-4" />
              View Careers Page
            </a>
            <button
              onClick={handleSignOut}
              className="mt-2 flex items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-medium text-muted hover:bg-red-500/10 hover:text-red-400"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
