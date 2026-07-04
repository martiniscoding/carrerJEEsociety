import { cn } from "@/lib/utils";

const GOLD = "#C8910A";

export function JeeLogo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="JEEsociety"
      className={cn("inline-flex items-center font-display font-black uppercase", className)}
    >
      <span style={{ color: GOLD }}>JEE</span>
      <span className="text-foreground">SOC</span>
      {/* Arrow replacing the "I" in SOCIETY */}
      <svg
        viewBox="0 0 10 16"
        aria-hidden="true"
        style={{ height: "0.72em", width: "auto", fill: GOLD, flexShrink: 0, margin: "0 0.5px" }}
      >
        <path d="M5 0 L10 6 L7 6 L7 12 L10 16 L5 14 L0 16 L3 12 L3 6 L0 6 Z" />
      </svg>
      <span className="text-foreground">ETY</span>
    </span>
  );
}
