"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LineChart, Line, ResponsiveContainer, Tooltip } from "recharts";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/ScrollReveal";
import { TrendingUp, TrendingDown, Minus, Zap, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Trend {
  slug: string;
  name: string;
  category: string;
  unit: string;
  sourceOrg: string;
  currentRank: number | null;
  currentScore: number | null;
  previousRank: number | null;
  previousScore: number | null;
  rankChange: number | null;
  year: number;
}

interface SparkData {
  current: number | null;
  previous: number | null;
}

function MiniSparkline({ current, previous }: SparkData) {
  const data = [
    { v: previous ?? 0 },
    { v: current ?? 0 },
  ];
  return (
    <div className="h-10 w-20">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line
            type="monotone"
            dataKey="v"
            stroke="#E8973B"
            strokeWidth={2}
            dot={{ r: 3, fill: "#E8973B", strokeWidth: 0 }}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function TrendCard({ trend, index }: { trend: Trend; index: number }) {
  const change = trend.rankChange ?? 0;
  const isUp = change > 0;
  const isDown = change < 0;

  const scoreDelta = (trend.currentScore ?? 0) - (trend.previousScore ?? 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
    >
      <Link
        href={`/indicators/${trend.slug}`}
        className="glass-card glass-card-hover group relative flex items-center justify-between rounded-xl p-5"
      >
        {/* Left side */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate text-sm font-medium text-paper transition-colors group-hover:text-saffron">
              {trend.name}
            </h3>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="rounded-md bg-horizon/40 px-2 py-0.5 text-[10px] text-paper-muted/70">
              {trend.category}
            </span>
            <span className="text-[10px] text-paper-muted/40">{trend.year}</span>
          </div>
        </div>

        {/* Sparkline */}
        <div className="mx-4 hidden sm:block">
          <MiniSparkline current={trend.currentRank} previous={trend.previousRank} />
        </div>

        {/* Right side - rank + change */}
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="font-data text-xl font-bold text-saffron">
              {trend.currentRank != null ? `#${trend.currentRank}` : "\u2014"}
            </div>
            <div className="type-label text-paper-muted/50">
              prev {trend.previousRank != null ? `#${trend.previousRank}` : "\u2014"}
            </div>
          </div>

          {/* Change badge */}
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-xl border text-xs font-bold",
              isUp && "border-emerald/30 bg-emerald/10 text-emerald",
              isDown && "border-signal-red/30 bg-signal-red/10 text-signal-red",
              !isUp && !isDown && "border-horizon/30 bg-horizon/10 text-paper-muted/50"
            )}
          >
            {isUp ? (
              <ArrowUpRight className="h-4 w-4" />
            ) : isDown ? (
              <ArrowDownRight className="h-4 w-4" />
            ) : (
              <Minus className="h-4 w-4" />
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function TrendsPage() {
  usePageTitle("Trend Alerts");

  const [improvers, setImprovers] = useState<Trend[]>([]);
  const [decliners, setDecliners] = useState<Trend[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/trends")
      .then((r) => r.json())
      .then((d) => {
        setImprovers(d.improvers ?? []);
        setDecliners(d.decliners ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const totalTracked = improvers.length + decliners.length;
  const biggestImprover = improvers[0];
  const biggestDecliner = decliners[0];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <Breadcrumb items={[{ label: "Trends" }]} />
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-8 rounded-full meridian-gradient" />
            <span className="type-label text-saffron">Year-over-Year</span>
          </div>
          <h1 className="type-section text-paper">Trend Alerts</h1>
          <p className="mt-2 max-w-xl text-sm text-paper-muted">
            India&apos;s biggest rank changes year-over-year across all tracked indicators.
          </p>
        </ScrollReveal>

        {/* Summary stats */}
        <ScrollReveal>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="glass-card flex items-center gap-3 rounded-xl px-4 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-saffron/10 text-saffron">
                <Zap className="h-4 w-4" />
              </div>
              <div>
                <div className="type-number text-saffron font-bold">{totalTracked}</div>
                <div className="type-label text-paper-muted/50">Indicators tracked</div>
              </div>
            </div>
            {biggestImprover && (
              <div className="glass-card flex items-center gap-3 rounded-xl px-4 py-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald/10 text-emerald">
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div>
                  <div className="type-number text-emerald font-bold">+{biggestImprover.rankChange ?? 0}</div>
                  <div className="type-label text-paper-muted/50">Biggest climb</div>
                </div>
              </div>
            )}
            {biggestDecliner && (
              <div className="glass-card flex items-center gap-3 rounded-xl px-4 py-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-signal-red/10 text-signal-red">
                  <TrendingDown className="h-4 w-4" />
                </div>
                <div>
                  <div className="type-number text-signal-red font-bold">{biggestDecliner.rankChange ?? 0}</div>
                  <div className="type-label text-paper-muted/50">Biggest drop</div>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* Two-column grid */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* Improvers */}
          <div>
            <ScrollReveal>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 text-emerald border border-emerald/20">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="type-label text-emerald">Improvers</h2>
                  <p className="text-xs text-paper-muted/40">{improvers.length} indicators gained</p>
                </div>
              </div>
            </ScrollReveal>
            <div className="space-y-3">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="glass-card animate-pulse rounded-xl p-5">
                    <div className="h-4 w-40 rounded bg-horizon/40" />
                    <div className="mt-2 h-3 w-24 rounded bg-horizon/30" />
                  </div>
                ))
              ) : improvers.length === 0 ? (
                <div className="glass-card rounded-xl p-10 text-center text-sm text-paper-muted">
                  No rank improvements detected
                </div>
              ) : (
                <StaggerContainer>
                  {improvers.map((t, i) => (
                    <StaggerItem key={t.slug}>
                      <TrendCard trend={t} index={i} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </div>
          </div>

          {/* Decliners */}
          <div>
            <ScrollReveal>
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-signal-red/10 text-signal-red border border-signal-red/20">
                  <TrendingDown className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="type-label text-signal-red">Decliners</h2>
                  <p className="text-xs text-paper-muted/40">{decliners.length} indicators lost</p>
                </div>
              </div>
            </ScrollReveal>
            <div className="space-y-3">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="glass-card animate-pulse rounded-xl p-5">
                    <div className="h-4 w-40 rounded bg-horizon/40" />
                    <div className="mt-2 h-3 w-24 rounded bg-horizon/30" />
                  </div>
                ))
              ) : decliners.length === 0 ? (
                <div className="glass-card rounded-xl p-10 text-center text-sm text-paper-muted">
                  No rank declines detected
                </div>
              ) : (
                <StaggerContainer>
                  {decliners.map((t, i) => (
                    <StaggerItem key={t.slug}>
                      <TrendCard trend={t} index={i} />
                    </StaggerItem>
                  ))}
                </StaggerContainer>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
