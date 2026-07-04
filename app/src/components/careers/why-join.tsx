"use client";

import { motion } from "framer-motion";
import { GraduationCap, Globe2, Rocket, Zap } from "lucide-react";

const PILLARS = [
  {
    icon: GraduationCap,
    title: "Work with IITians",
    description: "Collaborate daily with mentors and founders from India's top IITs.",
  },
  {
    icon: Globe2,
    title: "Fully Remote",
    description: "Work from anywhere in India. We care about output, not your location.",
  },
  {
    icon: Rocket,
    title: "Grow Fast",
    description: "Small team, big mission — your impact and career compound quickly.",
  },
  {
    icon: Zap,
    title: "Real Impact",
    description: "Your work directly shapes outcomes for thousands of JEE aspirants.",
  },
];

export function WhyJoin() {
  return (
    <section id="why-join" className="relative py-10">
      <div className="container">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
              Why JEEsociety
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Built for people who want to matter
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4 rounded-2xl overflow-hidden">
            {PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="group flex flex-col gap-3 bg-surface px-7 py-8 transition-colors duration-200 hover:bg-brand-accent/[0.04]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent/10">
                  <pillar.icon className="h-5 w-5 text-brand-accent" strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-base font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
