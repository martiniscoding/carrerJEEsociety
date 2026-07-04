import type { Metadata } from "next";
import type { JobRole } from "@prisma/client";
import { getActiveJobRoles } from "@/lib/job-roles";
import { SITE_CONFIG, SITE_URL } from "@/lib/site";
import { Navbar } from "@/components/careers/navbar";
import { Hero } from "@/components/careers/hero";
import { WhyJoin } from "@/components/careers/why-join";
import { LocationSection } from "@/components/careers/location-section";
import { OpenPositions } from "@/components/careers/open-positions";
import { Footer } from "@/components/careers/footer";
import { FloatingApplyButton } from "@/components/careers/floating-apply-button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  alternates: { canonical: "/" },
  openGraph: {
    url: SITE_URL,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
};

function StructuredData({ roles }: { roles: JobRole[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "JEEsociety",
        url: SITE_URL,
        description:
          "Premium IIT JEE mentorship platform built by IITians, helping serious aspirants reach their dream colleges.",
      },
      ...roles.map((role) => ({
        "@type": "JobPosting",
        title: role.title,
        description: role.description,
        datePosted: role.createdAt.toISOString().split("T")[0],
        employmentType: role.employmentType,
        hiringOrganization: {
          "@type": "Organization",
          name: "JEEsociety",
          sameAs: SITE_URL,
        },
        jobLocationType: "TELECOMMUTE",
        applicantLocationRequirements: { "@type": "Country", name: "India" },
        directApply: true,
        url: `${SITE_URL}/apply?role=${role.slug}`,
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default async function HomePage() {
  const roles = await getActiveJobRoles();

  return (
    <>
      <StructuredData roles={roles} />
      <Navbar />
      <main>
        <Hero />
        <OpenPositions roles={roles} />
        <WhyJoin />
        <LocationSection />
      </main>
      <Footer />
      <FloatingApplyButton />
    </>
  );
}
