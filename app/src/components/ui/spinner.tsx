import { cn } from "@/lib/utils";

export function Spinner({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-8 w-8", className)} role="status" aria-label="Loading">
      <div className="absolute inset-0 rounded-full border-2 border-black/10" />
      <div className="absolute inset-0 rounded-full border-2 border-brand-accent border-t-transparent animate-spin" />
    </div>
  );
}
