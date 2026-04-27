export type SentimentLabel = "Positive" | "Negative" | "Neutral";

export function normalizeSentiment(raw: string): SentimentLabel {
  const v = String(raw ?? "").trim().toLowerCase();
  if (v === "positive" || v === "pos") return "Positive";
  if (v === "negative" || v === "neg") return "Negative";
  return "Neutral";
}

export function sentimentColor(label: SentimentLabel) {
  switch (label) {
    case "Positive":
      return {
        text: "text-emerald-300",
        ring: "ring-emerald-400/25",
        bg: "bg-emerald-500/10",
        glow: "shadow-[0_0_0_1px_rgba(16,185,129,0.18),0_16px_70px_rgba(16,185,129,0.12)]",
      } as const;
    case "Negative":
      return {
        text: "text-rose-300",
        ring: "ring-rose-400/25",
        bg: "bg-rose-500/10",
        glow: "shadow-[0_0_0_1px_rgba(244,63,94,0.18),0_16px_70px_rgba(244,63,94,0.10)]",
      } as const;
    default:
      return {
        text: "text-sky-300",
        ring: "ring-sky-400/25",
        bg: "bg-sky-500/10",
        glow: "shadow-[0_0_0_1px_rgba(56,189,248,0.18),0_16px_70px_rgba(56,189,248,0.10)]",
      } as const;
  }
}

