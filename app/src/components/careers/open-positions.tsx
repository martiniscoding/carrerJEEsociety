"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { JobRole } from "@prisma/client";
import { Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { PositionCard } from "@/components/careers/position-card";

export function OpenPositions({ roles }: { roles: JobRole[] }) {
  const [filter, setFilter] = useState("All");

  const departments = useMemo(
    () => ["All", ...Array.from(new Set(roles.map((r) => r.department)))],
    [roles]
  );

  const filteredRoles = useMemo(
    () => (filter === "All" ? roles : roles.filter((r) => r.department === filter)),
    [filter, roles]
  );

  return (
    <section id="open-positions" className="relative py-14">
      <div className="container">
        <SectionHeading
          eyebrow="Open Positions"
          title="Find your role"
          description="One mission, many ways to contribute. Whichever team you join, you'll be shipping work that reaches students the same week."
        />

        {roles.length === 0 ? (
          <div className="mx-auto mt-16 flex max-w-md flex-col items-center gap-3 rounded-2xl border border-border bg-surface/60 py-16 text-center backdrop-blur-xl">
            <Briefcase className="h-8 w-8 text-muted" />
            <p className="text-sm text-muted">
              No open positions right now — check back soon, we&rsquo;re growing fast.
            </p>
          </div>
        ) : (
          <>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setFilter(dept)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200",
                    filter === dept
                      ? "border-brand-accent bg-brand-accent/15 text-foreground"
                      : "border-border bg-transparent text-muted hover:border-brand-accent/30 hover:text-foreground"
                  )}
                >
                  {dept}
                </button>
              ))}
            </div>

            <motion.div layout className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredRoles.map((role, i) => (
                <PositionCard key={role.id} role={role} index={i} />
              ))}
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
