"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { GlassCard } from "@/components/ui/GlassCard";
import { CountUp } from "@/components/ui/CountUp";

export function StatCard({
  title,
  value,
  accent,
  subtitle,
}: {
  title: string;
  value: number;
  subtitle?: string;
  accent: "indigo" | "emerald" | "rose" | "sky";
}) {
  const accentClasses =
    accent === "emerald"
      ? {
          dot: "bg-emerald-400",
          glow: "shadow-[0_0_30px_rgba(16,185,129,0.40)]",
          text: "text-emerald-200",
          ring: "ring-emerald-400/20",
        }
      : accent === "rose"
        ? {
            dot: "bg-rose-400",
            glow: "shadow-[0_0_30px_rgba(244,63,94,0.35)]",
            text: "text-rose-200",
            ring: "ring-rose-400/20",
          }
        : accent === "sky"
          ? {
              dot: "bg-sky-400",
              glow: "shadow-[0_0_30px_rgba(56,189,248,0.35)]",
              text: "text-sky-200",
              ring: "ring-sky-400/20",
            }
          : {
              dot: "bg-indigo-400",
              glow: "shadow-[0_0_30px_rgba(99,102,241,0.35)]",
              text: "text-indigo-200",
              ring: "ring-indigo-400/20",
            };

  return (
    <GlassCard className={cn("p-6 ring-1", accentClasses.ring)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className={cn("h-2.5 w-2.5 rounded-full", accentClasses.dot, accentClasses.glow)} />
            <p className="text-sm font-semibold text-white/75">{title}</p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={cn("mt-4 text-4xl font-semibold tracking-tight", accentClasses.text)}
          >
            <CountUp value={value} />
          </motion.div>
          <p className="mt-2 text-xs text-white/55">
            {subtitle ?? "Updated every ~2–3 seconds"}
          </p>
        </div>

        <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/3">
          <div className={cn("h-2.5 w-2.5 rounded-full", accentClasses.dot)} />
        </div>
      </div>
    </GlassCard>
  );
}

