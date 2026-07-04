import { headers } from "next/headers";
import { auth } from "@/lib/auth";

/** Returns the active admin session, or null if unauthenticated. Used to guard admin-only API routes. */
export async function requireAdminSession() {
  const session = await auth.api.getSession({ headers: await headers() });
  return session;
}
