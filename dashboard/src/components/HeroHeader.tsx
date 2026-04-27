"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

export function HeroHeader({
  updatedAt,
  source,
}: {
  updatedAt?: string;
  source?: string | null;
}) {
  return (
    <GlassCard hover={false} className="p-7 md:p-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-xs font-semibold text-white/80"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.65)]" />
            Live sentiment stream (auto-refresh)
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-5xl"
          >
            Real-Time Tweet Sentiment Analysis{" "}
            <span className="text-white/70">using Apache Storm</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-base leading-7 text-white/70 md:text-lg"
          >
            A production-style dashboard that visualizes a streaming pipeline
            end-to-end: CSV ingestion → Storm topology → ML inference (TF‑IDF +
            LinearSVM) → live UI.
          </motion.p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-white/70">
          <div className="flex items-center justify-between gap-6 rounded-xl border border-white/10 bg-white/2 px-4 py-3">
            <span className="text-white/60">Source</span>
            <span className="max-w-[260px] truncate font-mono text-xs text-white/75">
              {source ?? "—"}
            </span>
          </div>
          <div className="flex items-center justify-between gap-6 rounded-xl border border-white/10 bg-white/2 px-4 py-3">
            <span className="text-white/60">Last update</span>
            <span className="font-mono text-xs text-white/75">
              {updatedAt ? new Date(updatedAt).toLocaleString() : "—"}
            </span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

