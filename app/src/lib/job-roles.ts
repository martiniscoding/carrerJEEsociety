import { cache } from "react";
import { prisma } from "@/lib/prisma";

/**
 * Server-only data helpers for job roles. Wrapped in React's `cache()` so
 * multiple components reading roles within the same request (e.g. the
 * careers page hero + structured data + position grid) share one query.
 */

export const getActiveJobRoles = cache(async () => {
  return prisma.jobRole.findMany({
    where: { active: true },
    orderBy: { order: "asc" },
  });
});

export const getAllJobRoles = cache(async () => {
  return prisma.jobRole.findMany({
    orderBy: { order: "asc" },
  });
});

export async function getJobRoleBySlug(slug: string) {
  return prisma.jobRole.findUnique({ where: { slug } });
}
