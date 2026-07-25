"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import { CountryFlag } from "@/components/shared/CountryFlag";
import { SourceBadge } from "@/components/shared/SourceBadge";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { useChartColors } from "@/lib/hooks/useChartColors";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/ScrollReveal";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { TrendingUp, TrendingDown, Minus, BarChart3, Globe2, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface IndicatorData {
  name: string;
  slug: string;
  category: string;
  unit: string;
  sourceOrg: string;
  higherIsBetter: boolean;
  totalCountries: number;
  india?: { rank: number | null; score: number | null };
  rankings?: Array<{ iso: string; country: string; rank: number; score: number }>;
}

interface CountryInfo {
  iso: string;
  name: string;
  indicators: IndicatorData[];
}

export default function CountryProfilePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = use(params);
  const iso = code.toUpperCase();

  usePageTitle(`${iso} Country Profile`);
  const [country, setCountry] = useState<CountryInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const chartColors = useChartColors();

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/countries/${iso}`);
        if (res.ok) {
          setCountry(await res.json());
        }
      } catch {}
      setLoading(false);
    }
    load();
  }, [iso]);

  if (loading) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10">
        <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
          <div className="space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass-card animate-pulse rounded-2xl p-6">
                <div className="h-5 w-48 rounded bg-horizon/40" />
                <div className="mt-3 h-3 w-32 rounded bg-horizon/30" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  }

  if (!country) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10">
        <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
          <Breadcrumb items={[{ label: "Map", href: "/map" }, { label: "Not Found" }]} />
          <div className="glass-card flex flex-col items-center rounded-2xl py-20">
            <Globe2 className="mb-4 h-12 w-12 text-horizon/40" />
            <p className="text-lg font-medium text-paper-muted">Country not found</p>
            <p className="mt-1 text-sm text-paper-muted/60">No data available for {iso}</p>
          </div>
        </div>
      </motion.div>
    );
  }

  const indicators = country.indicators.filter((ind) => {
    const r = ind.rankings?.find((r) => r.iso === iso);
    return r && r.score != null;
  });

  const radarData = indicators.slice(0, 12).map((ind) => {
    const rank = ind.india?.rank ?? 0;
    const total = ind.totalCountries || 1;
    return {
      indicator: ind.name.length > 18 ? ind.name.slice(0, 16) + "..." : ind.name,
      value: Math.max(0, ((total - rank) / total) * 100),
      fullName: ind.name,
    };
  });

  const barData = indicators.slice(0, 15).map((ind) => {
    const rank = ind.india?.rank ?? 0;
    return {
      name: ind.name.length > 20 ? ind.name.slice(0, 18) + "..." : ind.name,
      rank,
      fullName: ind.name,
    };
  });

  const avgRank = indicators.length > 0
    ? Math.round(indicators.reduce((sum, ind) => sum + (ind.india?.rank ?? 0), 0) / indicators.length)
    : null;

  const topFive = indicators.filter((ind) => (ind.india?.rank ?? 999) <= 10).length;
  const categories = [...new Set(indicators.map((ind) => ind.category))];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <Breadcrumb items={[{ label: "Map", href: "/map" }, { label: country.name }]} />

        {/* Country header */}
        <ScrollReveal>
          <div className="glass-card mb-8 rounded-2xl p-6 md:p-8">
            <div className="flex items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-horizon/30 bg-horizon/10">
                <CountryFlag code={iso} size="lg" />
              </div>
              <div>
                <h1 className="type-section text-paper">{country.name}</h1>
                <div className="mt-2 flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-horizon/20 px-2.5 py-1 text-xs text-paper-muted/70">
                    <MapPin className="h-3 w-3" />
                    {iso}
                  </span>
                  <span className="text-xs text-paper-muted/40">{indicators.length} indicators</span>
                </div>
              </div>
              {iso !== "IN" && (
                <div className="ml-auto">
                  <Link
                    href={`/compare?countries=IN,${iso}`}
                    className="btn-secondary !py-2 !text-xs"
                  >
                    <BarChart3 className="h-3.5 w-3.5" />
                    Compare with India
                  </Link>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Summary stats */}
        {indicators.length > 0 && (
          <ScrollReveal>
            <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="glass-card rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <BarChart3 className="h-3.5 w-3.5 text-saffron/60" />
                  <span className="type-label text-paper-muted/50">Avg Rank</span>
                </div>
                <div className="type-number text-saffron font-bold">
                  {avgRank != null ? `#${avgRank}` : "\u2014"}
                </div>
              </div>
              <div className="glass-card rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="h-3.5 w-3.5 text-emerald/60" />
                  <span className="type-label text-paper-muted/50">Top 10</span>
                </div>
                <div className="type-number text-emerald font-bold">{topFive}</div>
              </div>
              <div className="glass-card rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Globe2 className="h-3.5 w-3.5 text-blue-400/60" />
                  <span className="type-label text-paper-muted/50">Categories</span>
                </div>
                <div className="type-number text-blue-400 font-bold">{categories.length}</div>
              </div>
              <div className="glass-card rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Globe2 className="h-3.5 w-3.5 text-saffron/60" />
                  <span className="type-label text-paper-muted/50">Tracked</span>
                </div>
                <div className="type-number text-saffron font-bold">{indicators.length}</div>
              </div>
            </div>
          </ScrollReveal>
        )}

        {indicators.length === 0 ? (
          <div className="glass-card flex flex-col items-center rounded-2xl py-16">
            <Globe2 className="mb-4 h-12 w-12 text-horizon/40" />
            <p className="text-lg font-medium text-paper-muted">No indicator data for {country.name}</p>
          </div>
        ) : (
          <>
            {/* Charts row */}
            <div className="mb-8 grid gap-6 lg:grid-cols-2">
              {/* Radar */}
              <ScrollReveal>
                <div className="glass-card rounded-2xl p-6">
                  <div className="mb-5 flex items-center gap-2">
                    <Globe2 className="h-4 w-4 text-saffron/60" />
                    <h2 className="type-label text-paper-muted">Performance Radar</h2>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={radarData}>
                        <PolarGrid stroke={chartColors.grid} />
                        <PolarAngleAxis
                          dataKey="indicator"
                          tick={{ fill: chartColors.axisText, fontSize: 10 }}
                        />
                        <Radar
                          name={country.name}
                          dataKey="value"
                          stroke={chartColors.saffron}
                          fill={chartColors.saffron}
                          fillOpacity={0.15}
                          strokeWidth={2}
                        />
                        <Tooltip
                          contentStyle={{ background: chartColors.tooltipBg, border: `1px solid ${chartColors.tooltipBorder}`, borderRadius: 8, fontSize: 12, color: chartColors.tooltipText }}
                          labelStyle={{ color: chartColors.tooltipText }}
                          formatter={(v: any, _n: any, p: any) => [`${Math.round(Number(v))}%`, p?.payload?.fullName]}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </ScrollReveal>

              {/* Bar chart */}
              <ScrollReveal>
                <div className="glass-card rounded-2xl p-6">
                  <div className="mb-5 flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-emerald/60" />
                    <h2 className="type-label text-paper-muted">Rank Distribution</h2>
                  </div>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData} layout="vertical" margin={{ left: 0, right: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                        <XAxis type="number" tick={{ fill: chartColors.axisText, fontSize: 10 }} />
                        <YAxis type="category" dataKey="name" width={110} tick={{ fill: chartColors.axisText, fontSize: 10 }} />
                        <Bar dataKey="rank" fill={chartColors.saffron} radius={[0, 4, 4, 0]} />
                        <Tooltip
                          contentStyle={{ background: chartColors.tooltipBg, border: `1px solid ${chartColors.tooltipBorder}`, borderRadius: 8, fontSize: 12, color: chartColors.tooltipText }}
                          labelStyle={{ color: chartColors.tooltipText }}
                          formatter={(v: any, _n: any, p: any) => [`#${v}`, p?.payload?.fullName]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* All indicators table */}
            <ScrollReveal>
              <div className="glass-card overflow-hidden rounded-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-horizon/40 bg-horizon/10">
                        <th className="px-5 py-3 type-label text-left text-paper-muted/60">Indicator</th>
                        <th className="px-5 py-3 type-label text-left text-paper-muted/60">Category</th>
                        <th className="px-5 py-3 type-label text-center text-paper-muted/60">Rank</th>
                        <th className="px-5 py-3 type-label text-center text-paper-muted/60">Score</th>
                        <th className="px-5 py-3 type-label text-paper-muted/60">Source</th>
                        <th className="px-5 py-3" />
                      </tr>
                    </thead>
                    <tbody>
                      {indicators.map((ind, idx) => {
                        const rank = ind.india?.rank;
                        const rankStyle = rank != null && rank <= 10
                          ? "text-emerald"
                          : rank != null && rank <= 50
                            ? "text-saffron"
                            : "text-paper-muted";
                        return (
                          <tr
                            key={ind.slug}
                            className={cn(
                              "table-row-glow border-b border-horizon/10 last:border-0 transition-all",
                              idx % 2 === 0 ? "bg-transparent" : "bg-horizon/5"
                            )}
                          >
                            <td className="px-5 py-3.5">
                              <span className="font-medium text-paper">{ind.name}</span>
                            </td>
                            <td className="px-5 py-3.5">
                              <span className="rounded-md bg-horizon/40 px-2 py-0.5 text-[10px] text-paper-muted/70">{ind.category}</span>
                            </td>
                            <td className="px-5 py-3.5 text-center">
                              <span className={cn("font-data font-bold", rankStyle)}>
                                {rank != null ? `#${rank}` : "\u2014"}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-center font-data text-paper-muted">
                              {ind.india?.score != null ? `${ind.india.score}${ind.unit}` : "\u2014"}
                            </td>
                            <td className="px-5 py-3.5">
                              <SourceBadge organization={ind.sourceOrg} />
                            </td>
                            <td className="px-5 py-3.5">
                              <Link href={`/indicators/${ind.slug}`} className="inline-flex items-center gap-1 text-xs text-saffron hover:text-saffron/80 transition-colors">
                                View <span className="text-[10px]">&rarr;</span>
                              </Link>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </ScrollReveal>
          </>
        )}
      </div>
    </motion.div>
  );
}
