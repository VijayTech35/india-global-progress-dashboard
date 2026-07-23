"use client";

import { useState, useEffect, use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";

interface IndicatorDetail {
  slug: string;
  name: string;
  description: string;
  methodology: string;
  source: string;
  sourceUrl: string;
  confidence: "high" | "medium" | "low";
  india: {
    rank: number | null;
    score: number | null;
  };
  rankings: Array<{
    code: string;
    name: string;
    rank: number;
    score: number | null;
  }>;
}

const MOCK_HISTORICAL = [
  { year: "2020", score: 62.4 },
  { year: "2021", score: 63.1 },
  { year: "2022", score: 64.8 },
  { year: "2023", score: 65.9 },
  { year: "2024", score: 67.2 },
];

const CONFIDENCE_COLORS: Record<string, string> = {
  high: "text-emerald",
  medium: "text-saffron",
  low: "text-signal-red",
};

const CONFIDENCE_BG: Record<string, string> = {
  high: "bg-emerald/15",
  medium: "bg-saffron/15",
  low: "bg-signal-red/15",
};

export default function IndicatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const [data, setData] = useState<IndicatorDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/indicators/${resolvedParams.slug}`)
      .then((r) => r.json())
      .then((d: IndicatorDetail) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [resolvedParams.slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-saffron border-t-transparent" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-ink text-paper">
        <p className="text-lg">Indicator not found</p>
        <Link
          href="/map"
          className="mt-4 text-sm text-saffron hover:underline"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-ink"
    >
      <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <Link
          href="/map"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-paper/40 transition hover:text-saffron"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-paper">{data.name}</h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-paper/60">
            {data.description}
          </p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-saffron/30 bg-saffron/5 p-5">
            <p className="text-xs uppercase tracking-wider text-saffron/70">
              India&apos;s Rank
            </p>
            <p className="mt-1 text-3xl font-bold text-saffron">
              {data.india.rank != null ? `#${data.india.rank}` : "N/A"}
            </p>
          </div>
          <div className="rounded-xl border border-emerald/30 bg-emerald/5 p-5">
            <p className="text-xs uppercase tracking-wider text-emerald/70">
              India&apos;s Score
            </p>
            <p className="mt-1 text-3xl font-bold text-emerald">
              {data.india.score != null ? data.india.score.toFixed(1) : "N/A"}
            </p>
          </div>
          <div className="rounded-xl border border-horizon bg-panel p-5">
            <p className="text-xs uppercase tracking-wider text-paper/40">
              Source
            </p>
            <p className="mt-1 text-sm font-medium text-paper">
              {data.source}
            </p>
            {data.sourceUrl && (
              <a
                href={data.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-xs text-saffron hover:underline"
              >
                View Source ↗
              </a>
            )}
          </div>
          <div className="rounded-xl border border-horizon bg-panel p-5">
            <p className="text-xs uppercase tracking-wider text-paper/40">
              Confidence
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium",
                  CONFIDENCE_BG[data.confidence],
                  CONFIDENCE_COLORS[data.confidence]
                )}
              >
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full",
                    data.confidence === "high"
                      ? "bg-emerald"
                      : data.confidence === "medium"
                      ? "bg-saffron"
                      : "bg-signal-red"
                  )}
                />
                {data.confidence.charAt(0).toUpperCase() +
                  data.confidence.slice(1)}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-8 rounded-xl border border-horizon bg-panel p-6">
          <h2 className="mb-4 text-lg font-semibold text-paper">
            Historical Trend
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MOCK_HISTORICAL}>
                <XAxis
                  dataKey="year"
                  stroke="#1C2B45"
                  tick={{ fill: "#F5F1E8", fontSize: 12 }}
                />
                <YAxis
                  stroke="#1C2B45"
                  tick={{ fill: "#F5F1E8", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#121B2E",
                    border: "1px solid #1C2B45",
                    borderRadius: 8,
                    color: "#F5F1E8",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#E8973B"
                  strokeWidth={2}
                  dot={{ fill: "#E8973B", r: 5 }}
                  activeDot={{ r: 7, fill: "#E8973B" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-3 text-xs text-paper/30">
            Historical data shown for illustration. Source data covers a single
            reference year.
          </p>
        </div>

        <div className="rounded-xl border border-horizon bg-panel p-6">
          <h2 className="mb-4 text-lg font-semibold text-paper">
            Country Rankings
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-horizon">
                  <th className="pb-3 pr-4 font-medium text-paper/40">
                    Rank
                  </th>
                  <th className="pb-3 pr-4 font-medium text-paper/40">
                    Country
                  </th>
                  <th className="pb-3 text-right font-medium text-paper/40">
                    Score
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.rankings.map((row) => (
                  <tr
                    key={row.code}
                    className={cn(
                      "border-b border-horizon/30 transition",
                      row.code === "IND" ? "bg-saffron/5" : "hover:bg-horizon/20"
                    )}
                  >
                    <td
                      className={cn(
                        "py-2.5 pr-4 font-mono text-xs",
                        row.code === "IND"
                          ? "font-bold text-saffron"
                          : "text-paper/50"
                      )}
                    >
                      {row.rank}
                    </td>
                    <td
                      className={cn(
                        "py-2.5 pr-4",
                        row.code === "IND"
                          ? "font-semibold text-saffron"
                          : "text-paper"
                      )}
                    >
                      {row.name}
                      {row.code === "IND" && (
                        <span className="ml-2 text-xs text-saffron/60">
                          (India)
                        </span>
                      )}
                    </td>
                    <td
                      className={cn(
                        "py-2.5 text-right font-mono",
                        row.code === "IND"
                          ? "font-semibold text-saffron"
                          : "text-paper/60"
                      )}
                    >
                      {row.score != null ? row.score.toFixed(1) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {data.methodology && (
          <div className="mt-8 rounded-xl border border-horizon bg-panel p-6">
            <h2 className="mb-3 text-lg font-semibold text-paper">
              Methodology
            </h2>
            <p className="text-sm leading-relaxed text-paper/60">
              {data.methodology}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
