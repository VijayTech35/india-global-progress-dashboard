"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { ArrowLeft, Clock, CheckCircle, AlertTriangle, Database } from "lucide-react";
import { cn } from "@/lib/utils";

interface IndicatorStatus {
  slug: string;
  name: string;
  category: string;
  sourceOrg: string;
  recordCount: number;
  latestYear: number | null;
  earliestYear: number | null;
}

function getHealthColor(latestYear: number | null): { color: string; label: string; icon: React.ReactNode } {
  if (!latestYear) return { color: "text-paper-muted/50", label: "No data", icon: <Database className="h-4 w-4" /> };
  const age = new Date().getFullYear() - latestYear;
  if (age <= 1) return { color: "text-emerald", label: "Current", icon: <CheckCircle className="h-4 w-4" /> };
  if (age <= 3) return { color: "text-saffron", label: "Recent", icon: <Clock className="h-4 w-4" /> };
  return { color: "text-signal-red", label: "Outdated", icon: <AlertTriangle className="h-4 w-4" /> };
}

export default function DataStatusPage() {
  usePageTitle("Data Freshness");

  const [indicators, setIndicators] = useState<IndicatorStatus[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/data-status")
      .then((r) => r.json())
      .then((d) => { setIndicators(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const current = indicators.filter((i) => {
    const age = i.latestYear ? new Date().getFullYear() - i.latestYear : 999;
    return age <= 1;
  }).length;
  const recent = indicators.filter((i) => {
    const age = i.latestYear ? new Date().getFullYear() - i.latestYear : 999;
    return age > 1 && age <= 3;
  }).length;
  const outdated = indicators.filter((i) => {
    const age = i.latestYear ? new Date().getFullYear() - i.latestYear : 999;
    return age > 3;
  }).length;

  const healthScore = indicators.length > 0
    ? Math.round(((current * 100 + recent * 70 + outdated * 20) / (indicators.length * 100)) * 100)
    : 0;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10">
      <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <Link href="/dashboard" className="mb-6 inline-flex items-center gap-1.5 text-sm text-paper-muted transition hover:text-saffron">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="heading-bar font-heading text-3xl font-bold text-paper">Data Freshness</h1>
          <p className="mt-3 text-sm text-paper-muted">Health and recency of all indicator datasets</p>
        </div>

        {/* Stats cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-4">
          <div className="glass-card rounded-xl p-5 text-center">
            <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald/15 text-emerald">
              <CheckCircle className="h-5 w-5" />
            </div>
            <div className="font-heading text-2xl font-bold text-paper">{current}</div>
            <div className="text-xs text-paper-muted/60">Current (≤1yr)</div>
          </div>
          <div className="glass-card rounded-xl p-5 text-center">
            <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-saffron/15 text-saffron">
              <Clock className="h-5 w-5" />
            </div>
            <div className="font-heading text-2xl font-bold text-paper">{recent}</div>
            <div className="text-xs text-paper-muted/60">Recent (2-3yr)</div>
          </div>
          <div className="glass-card rounded-xl p-5 text-center">
            <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-signal-red/15 text-signal-red">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div className="font-heading text-2xl font-bold text-paper">{outdated}</div>
            <div className="text-xs text-paper-muted/60">Outdated (4yr+)</div>
          </div>
          <div className="glass-card rounded-xl p-5 text-center">
            <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-horizon/40 text-paper">
              <Database className="h-5 w-5" />
            </div>
            <div className="font-heading text-2xl font-bold text-paper">{indicators.length}</div>
            <div className="text-xs text-paper-muted/60">Total Indicators</div>
          </div>
        </div>

        {/* Health score bar */}
        <div className="glass-card mb-8 rounded-xl p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="font-heading text-sm font-semibold text-paper">Data Health Score</span>
            <span className={cn("font-data text-2xl font-bold", healthScore >= 80 ? "text-emerald" : healthScore >= 50 ? "text-saffron" : "text-signal-red")}>
              {healthScore}%
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-horizon/40">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${healthScore}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={cn("h-full rounded-full", healthScore >= 80 ? "bg-emerald" : healthScore >= 50 ? "bg-saffron" : "bg-signal-red")}
            />
          </div>
          <div className="mt-2 text-xs text-paper-muted/60">
            Based on recency of latest available data across all indicators
          </div>
        </div>

        {/* Table */}
        <div className="glass-card overflow-hidden rounded-2xl">
          {loading ? (
            <div className="space-y-3 p-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-10 animate-pulse rounded bg-horizon/30" />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-horizon/40 text-left">
                    <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-paper-muted/50">Indicator</th>
                    <th className="px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-paper-muted/50">Category</th>
                    <th className="px-5 py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-paper-muted/50">Records</th>
                    <th className="px-5 py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-paper-muted/50">Latest Year</th>
                    <th className="px-5 py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-paper-muted/50">Date Range</th>
                    <th className="px-5 py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-paper-muted/50">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {indicators.map((ind) => {
                    const health = getHealthColor(ind.latestYear);
                    return (
                      <tr key={ind.slug} className="table-row-glow border-b border-horizon/20 last:border-0">
                        <td className="px-5 py-3">
                          <Link href={`/indicators/${ind.slug}`} className="font-medium text-paper hover:text-saffron">
                            {ind.name}
                          </Link>
                        </td>
                        <td className="px-5 py-3">
                          <span className="rounded-md bg-horizon/40 px-2 py-0.5 text-[10px] text-paper-muted/70">{ind.category}</span>
                        </td>
                        <td className="px-5 py-3 text-center font-data text-paper-muted">{ind.recordCount}</td>
                        <td className="px-5 py-3 text-center font-data font-bold text-paper">{ind.latestYear ?? "—"}</td>
                        <td className="px-5 py-3 text-center font-data text-xs text-paper-muted/60">
                          {ind.earliestYear && ind.latestYear ? `${ind.earliestYear}–${ind.latestYear}` : "—"}
                        </td>
                        <td className="px-5 py-3">
                          <div className={cn("flex items-center justify-center gap-1.5 text-xs font-medium", health.color)}>
                            {health.icon}
                            {health.label}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
