"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface RankDistributionProps {
  ranks: number[];
}

export function RankDistribution({ ranks }: RankDistributionProps) {
  const distribution = useMemo(() => {
    const bins = [
      { label: "Top 10", min: 1, max: 10, color: "bg-emerald" },
      { label: "11-50", min: 11, max: 50, color: "bg-saffron" },
      { label: "51-100", min: 51, max: 100, color: "bg-yellow-400" },
      { label: "100+", min: 101, max: Infinity, color: "bg-signal-red" },
    ];
    const max = Math.max(...bins.map((b) => ranks.filter((r) => r >= b.min && r <= b.max).length), 1);
    return bins.map((b) => ({
      ...b,
      count: ranks.filter((r) => r >= b.min && r <= b.max).length,
      pct: Math.round((ranks.filter((r) => r >= b.min && r <= b.max).length / max) * 100),
    }));
  }, [ranks]);

  return (
    <div className="space-y-3">
      {distribution.map((bin) => (
        <div key={bin.label} className="flex items-center gap-3">
          <span className="w-12 text-right text-xs text-paper-muted/60 font-data">{bin.label}</span>
          <div className="flex-1 h-6 overflow-hidden rounded-lg bg-horizon/20">
            <div
              className={cn("h-full rounded-lg transition-all duration-1000 ease-out", bin.color)}
              style={{ width: `${bin.pct}%`, opacity: 0.8 }}
            />
          </div>
          <span className="w-8 text-right text-xs font-bold text-paper font-data">{bin.count}</span>
        </div>
      ))}
    </div>
  );
}
