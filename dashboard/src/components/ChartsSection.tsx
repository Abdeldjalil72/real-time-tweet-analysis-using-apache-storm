"use client";

import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { GlassCard } from "@/components/ui/GlassCard";
import type { PredictionStats } from "@/hooks/usePredictions";

const COLORS = {
  Positive: "#34d399",
  Negative: "#fb7185",
  Neutral: "#38bdf8",
} as const;

export function ChartsSection({ stats }: { stats: PredictionStats }) {
  const pieData = [
    { name: "Positive", value: stats.positive },
    { name: "Negative", value: stats.negative },
    { name: "Neutral", value: stats.neutral },
  ];

  const barData = [
    { label: "Positive", count: stats.positive },
    { label: "Neutral", count: stats.neutral },
    { label: "Negative", count: stats.negative },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <GlassCard className="p-6" hover={false}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-white/85">
              Sentiment distribution
            </h2>
            <p className="mt-1 text-xs text-white/55">
              Positive vs Negative vs Neutral
            </p>
          </div>
        </div>

        <div className="mt-6 h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={62}
                outerRadius={92}
                paddingAngle={4}
                stroke="rgba(255,255,255,0.18)"
              >
                {pieData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={COLORS[entry.name as keyof typeof COLORS]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "rgba(10, 14, 28, 0.92)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  borderRadius: 14,
                  color: "rgba(255,255,255,0.90)",
                  boxShadow: "0 30px 90px rgba(0,0,0,0.55)",
                }}
                labelStyle={{ color: "rgba(255,255,255,0.65)" }}
                cursor={{ fill: "rgba(255,255,255,0.04)" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
          {pieData.map((d) => (
            <div
              key={d.name}
              className="rounded-xl border border-white/10 bg-white/2 px-3 py-2"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    background:
                      COLORS[d.name as keyof typeof COLORS] ?? "#a1a1aa",
                  }}
                />
                <span className="font-semibold text-white/70">{d.name}</span>
              </div>
              <div className="mt-1 font-mono text-xs text-white/65">
                {d.value}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-6" hover={false}>
        <div>
          <h2 className="text-base font-semibold text-white/85">
            Live statistics
          </h2>
          <p className="mt-1 text-xs text-white/55">
            Bar view for quick comparison
          </p>
        </div>

        <div className="mt-6 h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} barCategoryGap={18}>
              <XAxis
                dataKey="label"
                tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12 }}
                axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 12 }}
                axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "rgba(10, 14, 28, 0.92)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  borderRadius: 14,
                  color: "rgba(255,255,255,0.90)",
                  boxShadow: "0 30px 90px rgba(0,0,0,0.55)",
                }}
                cursor={{ fill: "rgba(255,255,255,0.04)" }}
              />
              <Bar dataKey="count" radius={[14, 14, 14, 14]}>
                {barData.map((entry) => (
                  <Cell
                    key={entry.label}
                    fill={COLORS[entry.label as keyof typeof COLORS]}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 rounded-2xl border border-white/10 bg-white/2 px-4 py-3 text-xs text-white/60">
          Total processed: <span className="font-mono text-white/75">{stats.total}</span>
        </div>
      </GlassCard>
    </div>
  );
}

