import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { computeStats, parsePredictionsCsv } from "@/lib/predictions";

export const runtime = "nodejs";

function candidateCsvPaths() {
  const fromEnv = process.env.PREDICTIONS_CSV_PATH?.trim();
  const cwd = process.cwd(); // .../dashboard

  const candidates = [
    fromEnv,
    path.resolve(cwd, "predictions_output.csv"),
    path.resolve(cwd, "..", "predictions_output.csv"),
    path.resolve(cwd, "..", "..", "predictions_output.csv"),
  ].filter(Boolean) as string[];

  // de-dupe
  return [...new Set(candidates)];
}

async function readFirstExistingFile(paths: string[]) {
  for (const p of paths) {
    try {
      const content = await fs.readFile(p, "utf8");
      return { content, path: p };
    } catch {
      // try next
    }
  }
  return null;
}

export async function GET() {
  const csvPaths = candidateCsvPaths();
  const found = await readFirstExistingFile(csvPaths);

  if (!found) {
    return NextResponse.json(
      {
        ok: true,
        source: null,
        rows: [],
        stats: { total: 0, positive: 0, negative: 0, neutral: 0 },
        message:
          "predictions_output.csv not found yet. Start the Storm pipeline or set PREDICTIONS_CSV_PATH.",
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      },
    );
  }

  const rows = parsePredictionsCsv(found.content);
  const stats = computeStats(rows);

  return NextResponse.json(
    {
      ok: true,
      source: found.path,
      rows,
      stats,
      last: rows.length ? rows[rows.length - 1] : null,
      updatedAt: new Date().toISOString(),
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}

