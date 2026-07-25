"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { SourceBadge } from "@/components/shared/SourceBadge";
import { CountryFlag } from "@/components/shared/CountryFlag";
import { WatchlistButton } from "@/components/shared/WatchlistButton";
import { Sparkline } from "@/components/shared/Sparkline";

interface RankCardProps {
  name: string;
  rank: number | null;
  score: number | null;
  unit: string;
  sourceOrg: string;
  higherIsBetter: boolean;
  slug: string;
  category?: string;
  sparkData?: number[];
}

export function RankCard({
  name,
  rank,
  score,
  unit,
  sourceOrg,
  higherIsBetter,
  slug,
  category,
  sparkData,
}: RankCardProps) {
  const progressPercent = rank ? Math.max(5, 100 - Math.min(rank, 100)) : 0;

  const getBarColor = (rank: number | null, higherIsBetter: boolean) => {
    if (rank === null) return "from-horizon/60 to-horizon/40";
    if (higherIsBetter) {
      if (rank <= 10) return "from-emerald to-emerald/70";
      if (rank <= 50) return "from-saffron to-saffron/70";
      return "from-signal-red/80 to-signal-red/50";
    } else {
      if (rank <= 10) return "from-signal-red/80 to-signal-red/50";
      if (rank <= 50) return "from-saffron to-saffron/70";
      return "from-emerald to-emerald/70";
    }
  };

  const getBorderColor = (rank: number | null, higherIsBetter: boolean) => {
    if (rank === null) return "border-l-horizon/40";
    if (higherIsBetter) {
      if (rank <= 10) return "border-l-emerald";
      if (rank <= 50) return "border-l-saffron";
      return "border-l-signal-red/60";
    } else {
      if (rank <= 10) return "border-l-signal-red/60";
      if (rank <= 50) return "border-l-saffron";
      return "border-l-emerald";
    }
  };

  return (
    <Link
      href={`/indicators/${slug}`}
      className={cn(
        "glass-card glass-card-hover group relative block rounded-xl border-l-[3px] p-5",
        getBorderColor(rank, higherIsBetter)
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-heading text-sm font-semibold text-paper transition-colors group-hover:text-saffron">
              {name}
            </h3>
          </div>
          <div className="mt-1.5 flex items-center gap-2">
            {category && (
              <span className="inline-block rounded-md bg-horizon/40 px-2 py-0.5 text-[10px] font-medium text-paper-muted/70">
                {category}
              </span>
            )}
            {sourceOrg && (
              <SourceBadge organization={sourceOrg} />
            )}
          </div>
        </div>

        {/* Rank */}
        <div className="flex items-start gap-2 shrink-0">
          <div className="text-right">
            <div className="type-number-xl text-saffron transition-all duration-300 group-hover:glow-text-saffron rank-pulse">
              {rank !== null ? (
                <AnimatedNumber value={rank} prefix="#" duration={800} className="type-number-xl text-saffron" />
              ) : (
                "\u2014"
              )}
            </div>
            {score !== null && (
              <span className="font-data text-xs text-paper-muted">
                {score}{unit && <span className="ml-0.5 text-paper-muted/50">{unit}</span>}
              </span>
            )}
          </div>
          <WatchlistButton slug={slug} size="sm" className="mt-1" />
        </div>
      </div>

      {/* Sparkline */}
      {sparkData && sparkData.length > 1 && (
        <div className="mt-3 h-6 opacity-60 group-hover:opacity-100 transition-opacity">
          <Sparkline data={sparkData} color={higherIsBetter ? "#2FA88A" : "#E8973B"} />
        </div>
      )}

      {/* Progress bar */}
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-horizon/20">
        <div
          className={cn(
            "h-full rounded-full bg-gradient-to-r transition-all duration-700 ease-out",
            getBarColor(rank, higherIsBetter)
          )}
          style={{ width: rank ? `${progressPercent}%` : "0%" }}
        />
      </div>
    </Link>
  );
}
