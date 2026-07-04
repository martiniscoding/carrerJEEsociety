import type { Metadata } from "next";
import { AdminLoginForm } from "@/components/admin/login-form";
import { AnimatedBackground } from "@/components/careers/animated-background";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

interface AdminLoginPageProps {
  searchParams: Promise<{ redirect?: string }>;
}

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const { redirect } = await searchParams;

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <AnimatedBackground />
      <div className="relative z-10">
        <AdminLoginForm redirectTo={redirect && redirect.startsWith("/admin") ? redirect : "/admin"} />
      </div>
    </main>
  );
}
