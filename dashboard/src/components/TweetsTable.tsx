"use client";

import { GlassCard } from "@/components/ui/GlassCard";
import { SentimentBadge } from "@/components/ui/Badge";
import type { PredictionRow } from "@/hooks/usePredictions";

export function TweetsTable({ rows }: { rows: PredictionRow[] }) {
  const latestFirst = [...rows].reverse().slice(0, 100);

  return (
    <GlassCard className="p-6" hover={false}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-white/85">
            Live tweets stream
          </h2>
          <p className="mt-1 text-xs text-white/55">
            Showing the latest {latestFirst.length} rows (auto-refresh).
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/2 px-3 py-2 text-xs text-white/60">
          Scroll
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
        <div className="max-h-[420px] overflow-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead className="sticky top-0 z-10 bg-[#0B1020]/90 backdrop-blur">
              <tr className="text-xs uppercase tracking-wide text-white/55">
                <th className="px-4 py-3 font-semibold">Tweet</th>
                <th className="px-4 py-3 font-semibold">Prediction</th>
                <th className="px-4 py-3 font-semibold">Time</th>
              </tr>
            </thead>
            <tbody>
              {latestFirst.map((r, idx) => (
                <tr
                  key={`${r.time}-${idx}-${r.prediction}`}
                  className="border-t border-white/10 hover:bg-white/3"
                >
                  <td className="px-4 py-3 text-white/75">
                    <span className="line-clamp-2">{r.tweet}</span>
                  </td>
                  <td className="px-4 py-3">
                    <SentimentBadge label={r.prediction} />
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-white/60">
                    {r.time}
                  </td>
                </tr>
              ))}
              {!latestFirst.length ? (
                <tr className="border-t border-white/10">
                  <td
                    colSpan={3}
                    className="px-4 py-10 text-center text-sm text-white/55"
                  >
                    No rows yet. Once Storm writes to{" "}
                    <span className="font-mono">predictions_output.csv</span>,
                    they’ll appear here.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>
    </GlassCard>
  );
}

