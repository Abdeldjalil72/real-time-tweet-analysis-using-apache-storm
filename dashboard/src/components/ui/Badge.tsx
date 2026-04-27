"use client";

import { cn } from "@/lib/cn";
import { sentimentColor, type SentimentLabel } from "@/lib/sentiment";

export function SentimentBadge({
  label,
  className,
}: {
  label: SentimentLabel;
  className?: string;
}) {
  const c = sentimentColor(label);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1",
        "bg-white/[0.03] text-white/90 ring-white/10",
        c.bg,
        c.ring,
        c.text,
        className,
      )}
    >
      <span className={cn("h-2 w-2 rounded-full", c.bg, "ring-1", c.ring)} />
      {label}
    </span>
  );
}

