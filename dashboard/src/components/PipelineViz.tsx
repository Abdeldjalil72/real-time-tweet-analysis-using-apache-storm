"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/cn";

type Node = {
  title: string;
  subtitle: string;
  accent: "indigo" | "emerald" | "sky" | "rose";
};

const NODES: Node[] = [
  { title: "CSV Input", subtitle: "tweet stream source", accent: "indigo" },
  { title: "TweetSpout", subtitle: "emits tuples", accent: "sky" },
  { title: "CleaningBolt", subtitle: "tokenize / normalize", accent: "indigo" },
  { title: "PredictionBolt", subtitle: "TF‑IDF + LinearSVM", accent: "emerald" },
  { title: "OutputBolt", subtitle: "write CSV rows", accent: "sky" },
  { title: "Dashboard", subtitle: "real-time UI", accent: "rose" },
];

function accentClasses(accent: Node["accent"]) {
  if (accent === "emerald")
    return {
      chip: "bg-emerald-500/10 text-emerald-200 ring-emerald-400/20",
      dot: "bg-emerald-400",
      glow: "shadow-[0_0_28px_rgba(16,185,129,0.35)]",
    };
  if (accent === "rose")
    return {
      chip: "bg-rose-500/10 text-rose-200 ring-rose-400/20",
      dot: "bg-rose-400",
      glow: "shadow-[0_0_28px_rgba(244,63,94,0.30)]",
    };
  if (accent === "sky")
    return {
      chip: "bg-sky-500/10 text-sky-200 ring-sky-400/20",
      dot: "bg-sky-400",
      glow: "shadow-[0_0_28px_rgba(56,189,248,0.30)]",
    };
  return {
    chip: "bg-indigo-500/10 text-indigo-200 ring-indigo-400/20",
    dot: "bg-indigo-400",
    glow: "shadow-[0_0_28px_rgba(99,102,241,0.30)]",
  };
}

export function PipelineViz() {
  return (
    <GlassCard className="p-6" hover={false}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-white/85">
            Apache Storm pipeline
          </h2>
          <p className="mt-1 text-xs text-white/55">
            End-to-end topology flow (animated)
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/2 px-3 py-2 text-xs text-white/60">
          CSV → UI
        </div>
      </div>

      <div className="mt-6">
        <div className="grid gap-4 lg:grid-cols-6">
          {NODES.map((n, idx) => {
            const ac = accentClasses(n.accent);
            return (
              <motion.div
                key={n.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: idx * 0.06,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "relative rounded-2xl border border-white/10 bg-white/2 px-4 py-4",
                  "shadow-[0_0_0_1px_rgba(255,255,255,0.04)]",
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold ring-1",
                      ac.chip,
                    )}
                  >
                    <span className={cn("h-2 w-2 rounded-full", ac.dot, ac.glow)} />
                    {n.title}
                  </span>
                  <span className="font-mono text-[10px] text-white/35">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <p className="mt-3 text-xs leading-5 text-white/60">
                  {n.subtitle}
                </p>

                {idx < NODES.length - 1 ? (
                  <AnimatedArrow delay={idx * 0.2} />
                ) : null}
              </motion.div>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl border border-white/10 bg-white/2 px-4 py-3 text-xs text-white/60">
          The dashboard reads <span className="font-mono text-white/75">predictions_output.csv</span>{" "}
          and refreshes automatically every ~2–3 seconds.
        </div>
      </div>
    </GlassCard>
  );
}

function AnimatedArrow({ delay }: { delay: number }) {
  return (
    <div className="pointer-events-none absolute -right-2 top-1/2 hidden -translate-y-1/2 lg:block">
      <div className="relative h-[2px] w-6 bg-white/10">
        <motion.div
          initial={{ x: -16, opacity: 0 }}
          animate={{ x: 16, opacity: [0, 1, 0] }}
          transition={{
            delay,
            repeat: Infinity,
            duration: 1.4,
            ease: "easeInOut",
          }}
          className="absolute left-0 top-[-3px] h-2 w-2 rounded-full bg-white/45"
        />
      </div>
    </div>
  );
}

