"use client";

import { ChartsSection } from "@/components/ChartsSection";
import { HeroHeader } from "@/components/HeroHeader";
import { LatestTweet } from "@/components/LatestTweet";
import { PipelineViz } from "@/components/PipelineViz";
import { StatCard } from "@/components/StatCard";
import { TweetsTable } from "@/components/TweetsTable";
import { GlassCard } from "@/components/ui/GlassCard";
import { usePredictionsPolling } from "@/hooks/usePredictions";

export default function Home() {
  return <Dashboard />;
}

function Dashboard() {
  const { data, rows, last, loading, error } = usePredictionsPolling(2500);

  const stats = data?.stats ?? {
    total: 0,
    positive: 0,
    negative: 0,
    neutral: 0,
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6 md:py-12">
        <div className="flex flex-col gap-6">
          <HeroHeader updatedAt={data?.updatedAt} source={data?.source} />

          {error ? (
            <GlassCard className="p-6" hover={false}>
              <div className="text-sm text-rose-200">Error: {error}</div>
            </GlassCard>
          ) : null}

          {data?.message ? (
            <GlassCard className="p-6" hover={false}>
              <div className="text-sm text-white/70">{data.message}</div>
            </GlassCard>
          ) : null}

          <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total tweets processed"
              value={stats.total}
              accent="indigo"
              subtitle={loading ? "Loading stream…" : "From predictions_output.csv"}
            />
            <StatCard
              title="Positive tweets"
              value={stats.positive}
              accent="emerald"
            />
            <StatCard
              title="Negative tweets"
              value={stats.negative}
              accent="rose"
            />
            <StatCard
              title="Neutral tweets"
              value={stats.neutral}
              accent="sky"
            />
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <LatestTweet last={last} />
            <PipelineViz />
          </section>

          <section>
            <ChartsSection stats={stats} />
          </section>

          <section>
            <TweetsTable rows={rows} />
          </section>

          <footer className="pt-2 text-center text-xs text-white/45">
            Auto-refresh every ~2.5s • Apache Storm → CSV → Dashboard
          </footer>
        </div>
      </div>
    </div>
  );
}

