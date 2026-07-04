"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Geometric grid + dual royal-red corner glows */}
      <div
        className="absolute inset-0 mask-fade-bottom"
        style={{
          backgroundImage: [
            "linear-gradient(to right, rgba(139,0,0,0.08) 1px, transparent 1px)",
            "linear-gradient(to bottom, rgba(139,0,0,0.08) 1px, transparent 1px)",
            "radial-gradient(circle 700px at 0% 180px, rgba(139,0,0,0.18), transparent)",
            "radial-gradient(circle 700px at 100% 180px, rgba(178,34,34,0.12), transparent)",
          ].join(", "),
          backgroundSize: "28px 28px, 28px 28px, 100% 100%, 100% 100%",
        }}
      />

      <motion.div
        className="absolute -top-32 left-[8%] h-[420px] w-[420px] rounded-full bg-brand-primary/10 blur-[120px]"
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 right-[6%] h-[360px] w-[360px] rounded-full bg-brand-accent/8 blur-[110px]"
        animate={{ y: [0, -40, 0], x: [0, -15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-brand-secondary/8 blur-[100px]"
        animate={{ y: [0, 25, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
    </div>
  );
}
