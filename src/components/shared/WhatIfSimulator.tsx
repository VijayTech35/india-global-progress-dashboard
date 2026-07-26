"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, ExternalLink } from "lucide-react";

interface WhatIfSimulatorProps {
  avgRank: number;
  totalIndicators: number;
}

export function WhatIfSimulator({ avgRank, totalIndicators }: WhatIfSimulatorProps) {
  const [improvements, setImprovements] = useState(10);
  const newAvg = Math.max(1, avgRank - Math.round(improvements * 0.3));
  const top10After = Math.min(totalIndicators, Math.round(totalIndicators * 0.15 + improvements * 0.5));

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-saffron" />
          <h3 className="type-label text-saffron">What-If Simulator</h3>
        </div>
        <Link
          href="/simulator"
          className="flex items-center gap-1 text-[10px] text-saffron/60 hover:text-saffron transition-colors"
        >
          Full simulator
          <ExternalLink className="h-2.5 w-2.5" />
        </Link>
      </div>
      <p className="text-sm text-paper-muted mb-4">
        If India improved by <span className="font-data text-saffron font-bold">{improvements}</span> ranks across indicators:
      </p>
      <input
        type="range"
        min={1}
        max={30}
        value={improvements}
        onChange={(e) => setImprovements(Number(e.target.value))}
        className="w-full accent-saffron"
      />
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="rounded-xl bg-horizon/10 p-3">
          <p className="type-label text-paper-muted/50">Avg Rank</p>
          <div className="flex items-baseline gap-1">
            <span className="type-number text-paper-muted line-through">#{avgRank}</span>
            <ArrowRight className="h-3 w-3 text-saffron" />
            <span className="type-number text-saffron font-bold">#{newAvg}</span>
          </div>
        </div>
        <div className="rounded-xl bg-horizon/10 p-3">
          <p className="type-label text-paper-muted/50">Top 10 Positions</p>
          <div className="flex items-baseline gap-1">
            <span className="type-number text-paper-muted line-through">~{Math.round(totalIndicators * 0.15)}</span>
            <ArrowRight className="h-3 w-3 text-emerald" />
            <span className="type-number text-emerald font-bold">~{top10After}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
