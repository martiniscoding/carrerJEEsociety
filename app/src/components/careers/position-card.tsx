"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { JobRole } from "@prisma/client";
import { ArrowUpRight, Briefcase } from "lucide-react";
import { ICON_MAP } from "@/lib/icon-map";
import { EMPLOYMENT_TYPE_LABELS } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

export function PositionCard({ role, index }: { role: JobRole; index: number }) {
  const Icon = ICON_MAP[role.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 p-7 backdrop-blur-xl transition-colors duration-300 hover:border-brand-accent/40 hover:shadow-glow"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient/15 ring-1 ring-brand-accent/30 transition-transform duration-300 group-hover:scale-110">
          {Icon ? (
            <Icon className="h-6 w-6 text-brand-accent" strokeWidth={1.75} />
          ) : (
            <Briefcase className="h-6 w-6 text-brand-accent" strokeWidth={1.75} />
          )}
        </div>
        <Badge variant="outline">{EMPLOYMENT_TYPE_LABELS[role.employmentType]}</Badge>
      </div>

      <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{role.title}</h3>
      <p className="mt-1 text-sm font-medium text-brand-accent">{role.department}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{role.description}</p>

      <Link
        href={`/apply?role=${role.slug}`}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors group-hover:text-brand-accent"
      >
        Apply for this role
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </motion.div>
  );
}
