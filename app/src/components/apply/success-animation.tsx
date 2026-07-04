"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function SuccessAnimation({ roleTitle }: { roleTitle: string }) {
  useEffect(() => {
    const colors = ["#8B0000", "#B22222", "#E63946", "#FFFFFF"];
    const fire = (particleRatio: number, opts: confetti.Options) =>
      confetti({
        ...opts,
        origin: { y: 0.6 },
        colors,
        particleCount: Math.floor(200 * particleRatio),
      });

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col items-center justify-center rounded-3xl border border-border bg-surface/80 px-8 py-20 text-center backdrop-blur-xl"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 14 }}
        className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-gradient shadow-glow-lg"
      >
        <CheckCircle2 className="h-10 w-10 text-white" strokeWidth={1.5} />
      </motion.div>

      <h2 className="mt-8 font-display text-3xl font-bold text-foreground">Application Submitted!</h2>
      <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-foreground/70">
        Thanks for applying for <strong className="text-foreground">{roleTitle}</strong>. Our team will
        review your application and reach out if it&rsquo;s a match.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link href="/">Back to Careers</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/apply">Apply for another role</Link>
        </Button>
      </div>
    </motion.div>
  );
}
