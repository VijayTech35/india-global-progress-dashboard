"use client";

import Link from "next/link";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { TrendArrow } from "./TrendArrow";

interface RankCardProps {
  name: string;
  rank: number | null;
  score: number | null;
  unit: string;
  sourceOrg: string;
  trend?: "up" | "down" | "flat";
  higherIsBetter: boolean;
  slug: string;
}

export function RankCard({
  name,
  rank,
  score,
  unit,
  sourceOrg,
  trend,
  higherIsBetter,
  slug,
}: RankCardProps) {
  const trendColor =
    trend === "up"
      ? higherIsBetter
        ? "text-emerald"
        : "text-signal-red"
      : trend === "down"
        ? higherIsBetter
          ? "text-signal-red"
          : "text-emerald"
        : "text-horizon";

  return (
    <Link
      href={`/indicators/${slug}`}
      className={cn(
        "group block rounded-xl border border-horizon/40 bg-panel p-5",
        "transition-all duration-200 ease-out",
        "hover:-translate-y-0.5 hover:border-saffron/30 hover:shadow-lg hover:shadow-ink/50"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-heading text-sm font-semibold text-paper">
            {name}
          </h3>
          {sourceOrg && (
            <span className="mt-1 inline-block rounded-full bg-horizon/60 px-2 py-0.5 text-[10px] font-medium text-paper-muted">
              {sourceOrg}
            </span>
          )}
        </div>
        {trend && <TrendArrow trend={trend} />}
      </div>

      <div className="mt-4 flex items-end gap-3">
        <span className="font-heading text-4xl font-bold tracking-tight text-saffron">
          {rank !== null ? `#${rank}` : "—"}
        </span>
        {score !== null && (
          <span className="mb-1 font-data text-sm text-paper-muted">
            {score}
            {unit && <span className="ml-0.5 text-xs">{unit}</span>}
          </span>
        )}
      </div>
    </Link>
  );
}
