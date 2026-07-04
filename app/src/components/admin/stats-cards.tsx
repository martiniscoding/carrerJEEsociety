"use client";

import { motion } from "framer-motion";
import { Briefcase, CalendarDays, Clock, Eye, Sparkles, Trophy, XCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { cn } from "@/lib/utils";

export interface DashboardStats {
  total: number;
  today: number;
  pending: number;
  reviewed: number;
  shortlisted: number;
  rejected: number;
  hired: number;
}

export function StatsCards({ stats }: { stats: DashboardStats }) {
  const cards = [
    { label: "Total Applications", value: stats.total, icon: Briefcase, accent: "text-foreground" },
    { label: "Today's Applications", value: stats.today, icon: CalendarDays, accent: "text-brand-accent" },
    { label: "Pending", value: stats.pending, icon: Clock, accent: "text-amber-400" },
    { label: "Reviewed", value: stats.reviewed, icon: Eye, accent: "text-blue-400" },
    { label: "Shortlisted", value: stats.shortlisted, icon: Sparkles, accent: "text-violet-400" },
    { label: "Hired", value: stats.hired, icon: Trophy, accent: "text-emerald-400" },
    { label: "Rejected", value: stats.rejected, icon: XCircle, accent: "text-zinc-400" },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: i * 0.05 }}
        >
          <Card className="p-5 transition-colors hover:border-brand-accent/30">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wide text-muted">{card.label}</span>
              <card.icon className={cn("h-4 w-4", card.accent)} />
            </div>
            <div className={cn("mt-3 font-display text-3xl font-bold", card.accent)}>
              <AnimatedCounter value={card.value} />
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
