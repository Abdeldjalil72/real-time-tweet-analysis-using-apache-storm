import Papa from "papaparse";
import { normalizeSentiment, type SentimentLabel } from "./sentiment";

export type PredictionRow = {
  tweet: string;
  prediction: SentimentLabel;
  time: string;
};

export type PredictionStats = {
  total: number;
  positive: number;
  negative: number;
  neutral: number;
};

export function computeStats(rows: PredictionRow[]): PredictionStats {
  let positive = 0;
  let negative = 0;
  let neutral = 0;
  for (const r of rows) {
    if (r.prediction === "Positive") positive += 1;
    else if (r.prediction === "Negative") negative += 1;
    else neutral += 1;
  }
  return { total: rows.length, positive, negative, neutral };
}

export function parsePredictionsCsv(csvText: string): PredictionRow[] {
  const parsed = Papa.parse(csvText, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: false,
  });

  if (parsed.errors?.length) {
    // fall back to “best-effort” by still returning whatever parsed produced
  }

  const data = Array.isArray(parsed.data) ? parsed.data : [];
  const rows: PredictionRow[] = [];

  for (const item of data) {
    const tweet = String((item as any)?.tweet ?? "").trim();
    const predictionRaw = String((item as any)?.prediction ?? "").trim();
    const time = String((item as any)?.time ?? "").trim();
    if (!tweet) continue;
    rows.push({
      tweet,
      prediction: normalizeSentiment(predictionRaw),
      time: time || "--:--:--",
    });
  }

  // newest last (Storm appends)
  return rows;
}

