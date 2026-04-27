/* eslint-disable @next/next/no-assign-module-variable */
"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type SentimentLabel = "Positive" | "Negative" | "Neutral";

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

export type PredictionsApiResponse = {
  ok: boolean;
  source: string | null;
  rows: PredictionRow[];
  stats: PredictionStats;
  last?: PredictionRow | null;
  updatedAt?: string;
  message?: string;
};

type State = {
  loading: boolean;
  error: string | null;
  data: PredictionsApiResponse | null;
};

export function usePredictionsPolling(intervalMs = 2500) {
  const [state, setState] = useState<State>({
    loading: true,
    error: null,
    data: null,
  });
  const timerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const fetchOnce = async () => {
    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;

    try {
      const res = await fetch("/api/predictions", {
        cache: "no-store",
        signal: ac.signal,
      });
      const json = (await res.json()) as PredictionsApiResponse;
      setState({ loading: false, error: null, data: json });
    } catch (e: any) {
      if (e?.name === "AbortError") return;
      setState((prev) => ({
        ...prev,
        loading: false,
        error: e?.message ? String(e.message) : "Failed to load predictions",
      }));
    }
  };

  useEffect(() => {
    fetchOnce();
    timerRef.current = window.setInterval(fetchOnce, intervalMs);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      abortRef.current?.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intervalMs]);

  const derived = useMemo(() => {
    const rows = state.data?.rows ?? [];
    const last = state.data?.last ?? (rows.length ? rows[rows.length - 1] : null);
    return { rows, last };
  }, [state.data]);

  return { ...state, ...derived, refresh: fetchOnce };
}

