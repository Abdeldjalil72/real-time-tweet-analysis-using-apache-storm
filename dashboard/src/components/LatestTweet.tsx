"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { SentimentBadge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { sentimentColor } from "@/lib/sentiment";
import type { PredictionRow } from "@/hooks/usePredictions";

export function LatestTweet({ last }: { last: PredictionRow | null }) {
  if (!last) {
    return (
      <GlassCard className="p-6" hover={false}>
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-white/85">
            Latest incoming tweet
          </h2>
          <span className="text-xs text-white/55">Waiting for data…</span>
        </div>
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/2 p-5 text-sm text-white/60">
          Start your Storm topology so it writes to <span className="font-mono">predictions_output.csv</span>.
        </div>
      </GlassCard>
    );
  }

  const c = sentimentColor(last.prediction);

  return (
    <GlassCard className={cn("p-6 ring-1", c.ring, c.glow)} hover={false}>
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-base font-semibold text-white/85">
              Latest incoming tweet
            </h2>
            <SentimentBadge label={last.prediction} />
          </div>
          <motion.p
            key={last.tweet + last.time + last.prediction}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 text-sm leading-6 text-white/75"
          >
            “{last.tweet}”
          </motion.p>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={cn(
              "rounded-xl border border-white/10 bg-white/2 px-4 py-3",
            )}
          >
            <p className="text-[11px] font-semibold uppercase tracking-wide text-white/50">
              Timestamp
            </p>
            <p className="mt-1 font-mono text-xs text-white/75">{last.time}</p>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

