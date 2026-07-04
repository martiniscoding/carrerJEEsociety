/**
 * Seeds the first admin account (via Better Auth's own sign-up flow, so
 * password hashing stays consistent with the library) and the default set
 * of job roles. Safe to re-run — both steps are idempotent.
 *
 * Usage: npm run db:seed
 */
import { EmploymentType } from "@prisma/client";
import { auth } from "../src/lib/auth";
import { prisma } from "../src/lib/prisma";

const DEFAULT_ROLES = [
  {
    slug: "mentor",
    title: "Mentor",
    department: "Mentorship",
    employmentType: EmploymentType.FLEXIBLE_CONTRACT,
    description:
      "Guide JEE aspirants 1-on-1 as an IITian mentor — share your strategy, study systems and accountability frameworks with serious students.",
    icon: "GraduationCap",
    order: 0,
  },
  {
    slug: "video-editor",
    title: "Video Editor",
    department: "Content & Creative",
    employmentType: EmploymentType.FULL_TIME,
    description:
      "Craft fast-paced, high-retention edits for reels, YouTube and ad creatives that make complex JEE concepts feel effortless.",
    icon: "Clapperboard",
    order: 1,
  },
  {
    slug: "graphic-designer",
    title: "Graphic Designer",
    department: "Content & Creative",
    employmentType: EmploymentType.FULL_TIME,
    description:
      "Design premium visual systems — social creatives, brand assets and study material that look as sharp as our mentorship.",
    icon: "Palette",
    order: 2,
  },
  {
    slug: "business-development-associate",
    title: "Business Development Associate",
    department: "Growth & Sales",
    employmentType: EmploymentType.FULL_TIME,
    description:
      "Own outreach and conversion conversations with prospective students and parents — turn interest into enrolled mentees.",
    icon: "TrendingUp",
    order: 3,
  },
  {
    slug: "content-creator",
    title: "Content Creator",
    department: "Content & Creative",
    employmentType: EmploymentType.FULL_TIME,
    description:
      "Build and star in short-form and long-form content that demystifies JEE prep for a generation raised on Instagram and YouTube.",
    icon: "Camera",
    order: 4,
  },
  {
    slug: "social-media-manager",
    title: "Social Media Manager",
    department: "Marketing",
    employmentType: EmploymentType.FULL_TIME,
    description:
      "Own the calendar, voice and growth strategy across Instagram, YouTube and X for India's fastest growing JEE mentorship brand.",
    icon: "Megaphone",
    order: 5,
  },
  {
    slug: "community-manager",
    title: "Community Manager",
    department: "Community",
    employmentType: EmploymentType.FULL_TIME,
    description:
      "Keep thousands of aspirants engaged, supported and accountable across our community channels every single day.",
    icon: "Users",
    order: 6,
  },
  {
    slug: "frontend-developer",
    title: "Frontend Developer",
    department: "Engineering",
    employmentType: EmploymentType.FULL_TIME,
    description:
      "Build the polished, fast interfaces students and mentors use daily — Next.js, TypeScript and an obsession with detail.",
    icon: "Code2",
    order: 7,
  },
  {
    slug: "backend-developer",
    title: "Backend Developer",
    department: "Engineering",
    employmentType: EmploymentType.FULL_TIME,
    description:
      "Design and scale the systems powering mentorship matching, progress tracking and content delivery for thousands of students.",
    icon: "Server",
    order: 8,
  },
  {
    slug: "ui-ux-designer",
    title: "UI / UX Designer",
    department: "Design",
    employmentType: EmploymentType.FULL_TIME,
    description:
      "Shape product experiences end-to-end — research, wireframes, premium visual design and the interactions that tie it together.",
    icon: "PenTool",
    order: 9,
  },
  {
    slug: "operations-associate",
    title: "Operations Associate",
    department: "Operations",
    employmentType: EmploymentType.FULL_TIME,
    description:
      "Keep the engine running — scheduling, vendor coordination, mentor onboarding and the processes that scale our ecosystem.",
    icon: "Settings2",
    order: 10,
  },
  {
    slug: "marketing-intern",
    title: "Marketing Intern",
    department: "Marketing",
    employmentType: EmploymentType.INTERNSHIP,
    description:
      "Get hands-on experience across performance marketing, content strategy and growth experiments at a fast-moving startup.",
    icon: "Sparkles",
    order: 11,
  },
];

async function seedAdmin() {
  const name = process.env.ADMIN_SEED_NAME;
  const email = process.env.ADMIN_SEED_EMAIL;
  const password = process.env.ADMIN_SEED_PASSWORD;

  if (!name || !email || !password) {
    throw new Error(
      "Set ADMIN_SEED_NAME, ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD in your .env before seeding."
    );
  }

  if (password.length < 8) {
    throw new Error("ADMIN_SEED_PASSWORD must be at least 8 characters.");
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log(`Admin account already exists for ${email} — skipping.`);
    return;
  }

  await auth.api.signUpEmail({ body: { name, email, password } });
  console.log(`Admin account created for ${email}. You can now sign in at /admin/login.`);
}

async function seedJobRoles() {
  for (const role of DEFAULT_ROLES) {
    await prisma.jobRole.upsert({
      where: { slug: role.slug },
      update: {},
      create: role,
    });
  }
  console.log(`Seeded ${DEFAULT_ROLES.length} default job roles (existing ones left untouched).`);
}

async function main() {
  await seedAdmin();
  await seedJobRoles();
}

main()
  .catch((err) => {
    console.error("Seed failed:", err.message ?? err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
