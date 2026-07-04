import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getActiveJobRoles } from "@/lib/job-roles";
import { SITE_URL } from "@/lib/site";
import { ApplicationForm } from "@/components/apply/application-form";
import { AnimatedBackground } from "@/components/careers/animated-background";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Apply",
  description: "Apply to join the JEEsociety team — mentorship, engineering, design, content and growth roles.",
  alternates: { canonical: "/apply" },
  openGraph: { url: `${SITE_URL}/apply` },
};

interface ApplyPageProps {
  searchParams: Promise<{ role?: string }>;
}

export default async function ApplyPage({ searchParams }: ApplyPageProps) {
  const { role } = await searchParams;
  const roles = await getActiveJobRoles();
  const roleMeta = role ? roles.find((r) => r.slug === role) : undefined;

  return (
    <main className="relative min-h-screen pb-24 pt-16">
      <div className="absolute inset-x-0 top-0 h-[480px]">
        <AnimatedBackground />
      </div>

      <div className="container relative z-10 max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Careers
        </Link>

        <div className="mt-8 text-center sm:text-left">
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {roleMeta ? `Apply for ${roleMeta.title}` : "Join JEEsociety"}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-foreground/65 sm:text-lg">
            {roleMeta
              ? roleMeta.description
              : "Fill out the application below and our team will get back to you shortly."}
          </p>
        </div>

        <div className="mt-12">
          <ApplicationForm roles={roles} defaultRole={roleMeta?.slug} />
        </div>
      </div>
    </main>
  );
}
