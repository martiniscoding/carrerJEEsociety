"use client";

import { motion } from "framer-motion";
import { MapPin, Wifi } from "lucide-react";

export function LocationSection() {
  return (
    <section className="relative py-10">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-2xl border border-border bg-surface px-8 py-10 shadow-card sm:flex-row sm:items-start sm:gap-10 sm:px-12 sm:py-12"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient/10 ring-1 ring-brand-accent/30">
            <MapPin className="h-7 w-7 text-brand-accent" strokeWidth={1.75} />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent">Our Location</p>
            <h2 className="mt-1.5 font-display text-2xl font-bold text-foreground">
              Mumbai, Maharashtra
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-foreground/70">
              JEEsociety is headquartered in Mumbai, but every role we offer is{" "}
              <span className="font-semibold text-foreground">fully remote</span> — you can work from
              anywhere in India. No relocation, no commute, just great work.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-accent/25 bg-brand-accent/8 px-4 py-1.5 text-sm font-medium text-brand-accent">
              <Wifi className="h-3.5 w-3.5" />
              100% Remote · Work from anywhere
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
