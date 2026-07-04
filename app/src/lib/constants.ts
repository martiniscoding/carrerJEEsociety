import type { ApplicationStatus, EmploymentType } from "@prisma/client";

// Job roles themselves are fully admin-managed (see src/lib/job-roles.ts and
// /admin/roles) and live in the JobRole table — there is no static list here.
// Employment type stays a small fixed taxonomy.
export const EMPLOYMENT_TYPE_LABELS: Record<EmploymentType, string> = {
  FULL_TIME: "Full-time",
  PART_TIME: "Part-time",
  INTERNSHIP: "Internship",
  FLEXIBLE_CONTRACT: "Flexible / Contract",
};

export const EMPLOYMENT_TYPE_OPTIONS: EmploymentType[] = [
  "FULL_TIME",
  "PART_TIME",
  "INTERNSHIP",
  "FLEXIBLE_CONTRACT",
];

export interface Benefit {
  title: string;
  description: string;
  icon: string;
}

export const BENEFITS: Benefit[] = [
  {
    title: "Remote Friendly",
    description: "Work from anywhere — we care about output, not your zip code.",
    icon: "Globe2",
  },
  {
    title: "Work With IITians",
    description: "Collaborate daily with mentors and founders from India's top IITs.",
    icon: "GraduationCap",
  },
  {
    title: "Flexible Hours",
    description: "Own your schedule and do your best work whenever that happens to be.",
    icon: "Clock",
  },
  {
    title: "Fast Growth",
    description: "Small team, big mission — your impact (and growth) compounds quickly.",
    icon: "Rocket",
  },
  {
    title: "Ownership",
    description: "No micromanagement. You own outcomes, not just tasks.",
    icon: "Target",
  },
  {
    title: "High Impact",
    description: "Your work directly shapes outcomes for thousands of JEE aspirants.",
    icon: "Zap",
  },
  {
    title: "Learning Culture",
    description: "Constant feedback, mentorship and resources to sharpen your craft.",
    icon: "BookOpen",
  },
  {
    title: "Young Team",
    description: "Work alongside ambitious peers who move fast and care deeply.",
    icon: "Users",
  },
  {
    title: "Professional Environment",
    description: "Premium standards, clear communication, zero corporate bloat.",
    icon: "ShieldCheck",
  },
];

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  PENDING: "Pending",
  REVIEWED: "Reviewed",
  SHORTLISTED: "Shortlisted",
  REJECTED: "Rejected",
  HIRED: "Hired",
};

export const STATUS_COLORS: Record<ApplicationStatus, string> = {
  PENDING: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  REVIEWED: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  SHORTLISTED: "bg-violet-500/15 text-violet-400 border-violet-500/30",
  REJECTED: "bg-zinc-500/15 text-zinc-400 border-zinc-500/30",
  HIRED: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
};

// Must match the literal size cap in src/app/api/uploadthing/core.ts —
// UploadThing only accepts a fixed set of power-of-two size strings.
export const MAX_RESUME_SIZE_MB = 4;
export const MAX_IIT_CARD_SIZE_MB = 4;
