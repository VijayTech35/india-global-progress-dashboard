"use client";

import { useEffect, useState, useMemo } from "react";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { SourceBadge } from "@/components/shared/SourceBadge";
import { ConfidenceIndicator } from "@/components/shared/ConfidenceIndicator";
import { TrendArrow } from "@/components/dashboard/TrendArrow";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/ScrollReveal";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { cn } from "@/lib/utils";
import { Search, ArrowUpDown, ArrowUp, ArrowDown, Minus, BarChart3, Eye } from "lucide-react";
import Link from "next/link";

interface IndicatorRow {
  id: string;
  name: string;
  slug: string;
  sourceOrg: string;
  sourceUrl: string;
  unit: string | null;
  higherIsBetter: boolean;
  category: {
    id: string;
    name: string;
    slug: string;
  };
  values: {
    rank: number | null;
    score: number | null;
    year: number;
    confidence: string;
    lastUpdated: string | null;
  }[];
}

type SortField = "rank" | "score" | "name" | "source" | "confidence" | "trend";
type SortDir = "asc" | "desc";

const RANK_COLORS: Record<string, string> = {
  top10: "bg-emerald/15 text-emerald border-emerald/30",
  top50: "bg-saffron/15 text-saffron border-saffron/30",
  low: "bg-signal-red/10 text-signal-red/80 border-signal-red/20",
  none: "bg-horizon/20 text-paper-muted/50 border-horizon/30",
};

function getRankStyle(rank: number | null): string {
  if (rank == null) return RANK_COLORS.none;
  if (rank <= 10) return RANK_COLORS.top10;
  if (rank <= 50) return RANK_COLORS.top50;
  return RANK_COLORS.low;
}

export default function ExplorerPage() {
  usePageTitle("Explorer");
  const [categories, setCategories] = useState<
    { id: string; name: string; slug: string; indicators: IndicatorRow[] }[]
  >([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("rank");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/indicators")
      .then((r) => r.json())
      .then((data) => {
        setCategories(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const allIndicators = useMemo(() => {
    return categories.flatMap((cat) =>
      cat.indicators.map((ind) => ({
        ...ind,
        category: cat,
        latestValue: ind.values[0] ?? null,
      }))
    );
  }, [categories]);

  const filtered = useMemo(() => {
    let result = allIndicators;
    if (activeCategory) result = result.filter((ind) => ind.category.slug === activeCategory);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (ind) =>
          ind.name.toLowerCase().includes(q) ||
          ind.sourceOrg.toLowerCase().includes(q) ||
          ind.category.name.toLowerCase().includes(q)
      );
    }
    result.sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      switch (sortField) {
        case "rank": return ((a.latestValue?.rank ?? Infinity) - (b.latestValue?.rank ?? Infinity)) * dir;
        case "score": return ((b.latestValue?.score ?? -Infinity) - (a.latestValue?.score ?? -Infinity)) * dir;
        case "name": return a.name.localeCompare(b.name) * dir;
        case "source": return a.sourceOrg.localeCompare(b.sourceOrg) * dir;
        case "confidence": {
          const order = { official: 3, estimated: 2, projected: 1, interpolated: 0 };
          const aVal = a.latestValue ? (order[a.latestValue.confidence.toLowerCase() as keyof typeof order] ?? -1) : -1;
          const bVal = b.latestValue ? (order[b.latestValue.confidence.toLowerCase() as keyof typeof order] ?? -1) : -1;
          return (aVal - bVal) * dir;
        }
        case "trend": {
          const getTrend = (ind: typeof a) => {
            if (!ind.latestValue || ind.values.length < 2) return 0;
            const current = ind.latestValue.score ?? 0;
            const prev = ind.values[1]?.score ?? current;
            return current > prev ? 1 : current < prev ? -1 : 0;
          };
          return (getTrend(a) - getTrend(b)) * dir;
        }
        default: return 0;
      }
    });
    return result;
  }, [allIndicators, activeCategory, search, sortField, sortDir]);

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir(field === "name" || field === "source" ? "asc" : "asc"); }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="h-3 w-3 opacity-30" />;
    return sortDir === "asc" ? <ArrowUp className="h-3 w-3 text-saffron" /> : <ArrowDown className="h-3 w-3 text-saffron" />;
  };

  const headers: { key: SortField; label: string; className?: string }[] = [
    { key: "rank", label: "Rank", className: "w-20" },
    { key: "name", label: "Indicator" },
    { key: "score", label: "Score", className: "w-24" },
    { key: "source", label: "Source", className: "w-36 hidden lg:table-cell" },
    { key: "confidence", label: "Confidence", className: "w-28 hidden xl:table-cell" },
    { key: "trend", label: "Trend", className: "w-20" },
  ];

  const getTrendForIndicator = (ind: typeof allIndicators[0]): "up" | "down" | "flat" => {
    if (!ind.latestValue || ind.values.length < 2) return "flat";
    const current = ind.latestValue.score ?? 0;
    const prev = ind.values[1]?.score ?? current;
    return current > prev ? "up" : current < prev ? "down" : "flat";
  };

  const withRank = allIndicators.filter((i) => i.latestValue?.rank != null);
  const avgRank = withRank.length > 0 ? Math.round(withRank.reduce((s, i) => s + (i.latestValue!.rank ?? 0), 0) / withRank.length) : 0;
  const top10 = withRank.filter((i) => (i.latestValue!.rank ?? 999) <= 10).length;

  return (
    <main className="flex-1 relative z-10">
      <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <Breadcrumb items={[{ label: "Explorer" }]} />
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-8 rounded-full meridian-gradient" />
            <span className="type-label text-saffron">Data Table</span>
          </div>
          <h1 className="type-section text-paper">Indicator Explorer</h1>
          <p className="mt-2 max-w-xl text-sm text-paper-muted">
            Browse and sort all indicators with source links, confidence levels, and trend data.
          </p>
        </ScrollReveal>

        {/* Summary row */}
        <ScrollReveal>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
            <div className="glass-card flex items-center gap-2 rounded-lg px-3 py-2">
              <BarChart3 className="h-3.5 w-3.5 text-saffron/60" />
              <span className="type-number text-saffron font-bold">{allIndicators.length}</span>
              <span className="text-paper-muted/50">indicators</span>
            </div>
            <div className="glass-card flex items-center gap-2 rounded-lg px-3 py-2">
              <span className="type-number text-emerald font-bold">#{avgRank}</span>
              <span className="text-paper-muted/50">avg rank</span>
            </div>
            <div className="glass-card flex items-center gap-2 rounded-lg px-3 py-2">
              <span className="type-number text-saffron font-bold">{top10}</span>
              <span className="text-paper-muted/50">in top 10</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Category chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-medium transition-all duration-200",
              activeCategory === null
                ? "bg-saffron/15 text-saffron shadow-sm shadow-saffron/10"
                : "border border-horizon/30 bg-panel/50 text-paper-muted hover:border-horizon/50 hover:text-paper"
            )}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setActiveCategory(activeCategory === cat.slug ? null : cat.slug)}
              className={cn(
                "rounded-xl px-4 py-2 text-xs font-medium transition-all duration-200",
                activeCategory === cat.slug
                  ? "bg-saffron/15 text-saffron shadow-sm shadow-saffron/10"
                  : "border border-horizon/30 bg-panel/50 text-paper-muted hover:border-horizon/50 hover:text-paper"
              )}
            >
              {cat.name}
              <span className="ml-1 opacity-50">{cat.indicators.length}</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative mt-4 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-saffron/50" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search indicators, sources..."
            className="input-premium !py-2.5 !pl-9 !pr-4 !text-sm"
            aria-label="Search indicators"
          />
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto rounded-xl glass-card">
          {loading ? (
            <div className="p-8">
              <div className="space-y-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="flex animate-pulse items-center gap-4">
                    <div className="h-8 w-14 rounded-lg shimmer-premium" />
                    <div className="h-5 flex-1 rounded shimmer-premium" />
                    <div className="h-5 w-16 rounded shimmer-premium" />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-horizon/40 bg-horizon/10">
                  {headers.map((h, i) => (
                    <th key={i} className={cn("px-4 py-3 type-label text-paper-muted/60", h.className)}>
                      <button onClick={() => handleSort(h.key)} className="inline-flex items-center gap-1 transition-colors hover:text-saffron">
                        {h.label}
                        <SortIcon field={h.key} />
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-sm text-paper-muted">
                      No indicators found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((ind, idx) => (
                    <tr
                      key={ind.id}
                      className={cn(
                        "table-row-glow border-b border-horizon/10 transition-all last:border-0 group",
                        idx % 2 === 0 ? "bg-transparent" : "bg-horizon/5"
                      )}
                    >
                      <td className="px-4 py-3">
                        <span className={cn("inline-flex h-7 min-w-[2.5rem] items-center justify-center rounded-lg border px-2 font-data text-xs font-bold", getRankStyle(ind.latestValue?.rank ?? null))}>
                          {ind.latestValue?.rank != null ? `#${ind.latestValue.rank}` : "\u2014"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Link href={`/indicators/${ind.slug}`} className="font-medium text-paper transition-colors hover:text-saffron">
                          {ind.name}
                        </Link>
                        <span className="ml-2 inline-block rounded bg-horizon/40 px-1.5 py-0.5 text-[10px] text-paper-muted">
                          {ind.category.name}
                        </span>
                      </td>
                      <td className="px-4 py-3 type-number text-sm font-bold text-paper">
                        {ind.latestValue?.score != null ? ind.latestValue.score : "\u2014"}
                        {ind.unit && ind.latestValue?.score != null && (
                          <span className="ml-0.5 text-xs text-paper-muted font-normal">{ind.unit}</span>
                        )}
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <SourceBadge organization={ind.sourceOrg} url={ind.sourceUrl} />
                      </td>
                      <td className="px-4 py-3 hidden xl:table-cell">
                        {ind.latestValue?.confidence && (
                          <ConfidenceIndicator level={ind.latestValue.confidence} />
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {ind.latestValue?.score != null ? (
                          <TrendArrow trend={getTrendForIndicator(ind)} />
                        ) : (
                          <Minus className="h-3.5 w-3.5 text-horizon" />
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-paper-muted/50">
          {filtered.length} indicator{filtered.length !== 1 ? "s" : ""} shown
        </p>
      </section>
    </main>
  );
}
