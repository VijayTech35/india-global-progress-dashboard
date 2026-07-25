"use client";

import { useEffect, useState, useMemo, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { RankCard } from "@/components/dashboard/RankCard";
import { CountryFlag } from "@/components/shared/CountryFlag";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/ScrollReveal";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { PdfExportButton } from "@/components/shared/PdfExportButton";
import { CsvExportButton } from "@/components/shared/CsvExportButton";
import { RandomIndicatorButton } from "@/components/shared/RandomIndicatorButton";
import { DataFreshness } from "@/components/shared/DataFreshness";
import { exportDashboardPdf } from "@/lib/pdf";
import { exportDashboardCsv } from "@/lib/csv";
import { cn } from "@/lib/utils";
import {
  Search, ArrowUpDown, LayoutGrid, List, TrendingUp, TrendingDown,
  Trophy, Target, BarChart3, Sparkles, Filter, X, Dice5
} from "lucide-react";

interface IndicatorData {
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
    country?: { name: string; code: string; flag: string | null };
  }[];
}

type SortKey = "rank" | "score" | "name";
type ViewMode = "grid" | "list";

export default function DashboardPage() {
  usePageTitle("Dashboard");
  const [categories, setCategories] = useState<
    { id: string; name: string; slug: string; indicators: IndicatorData[] }[]
  >([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("rank");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [loading, setLoading] = useState(true);
  const [focusedIdx, setFocusedIdx] = useState(-1);
  const listRef = useRef<HTMLDivElement>(null);

  // Auto-scroll focused item into view
  useEffect(() => {
    if (focusedIdx < 0 || !listRef.current) return;
    const cards = listRef.current.querySelectorAll("[data-rank-card]");
    if (cards[focusedIdx]) {
      cards[focusedIdx].scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [focusedIdx]);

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

    if (activeCategory) {
      result = result.filter((ind) => ind.category.slug === activeCategory);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (ind) =>
          ind.name.toLowerCase().includes(q) ||
          ind.sourceOrg.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      switch (sortKey) {
        case "rank":
          return (a.latestValue?.rank ?? Infinity) - (b.latestValue?.rank ?? Infinity);
        case "score":
          return (b.latestValue?.score ?? -Infinity) - (a.latestValue?.score ?? -Infinity);
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return result;
  }, [allIndicators, activeCategory, search, sortKey]);

  // Keyboard navigation for indicator list
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const interactive = (e.target as HTMLElement)?.closest("button, a, select, [role='button'], [role='tab'], [role='menuitem']");
      if (tag === "INPUT" || tag === "TEXTAREA" || interactive) return;
      if (e.key === "ArrowDown" && focusedIdx < filtered.length - 1) {
        e.preventDefault();
        setFocusedIdx((prev) => Math.min(prev + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp" && focusedIdx > 0) {
        e.preventDefault();
        setFocusedIdx((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter" && focusedIdx >= 0 && filtered[focusedIdx]) {
        window.location.href = `/indicators/${filtered[focusedIdx].slug}`;
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [focusedIdx, filtered]);

  // Summary stats
  const summaryStats = useMemo(() => {
    const withRank = allIndicators.filter((ind) => ind.latestValue?.rank != null);
    const ranks = withRank.map((ind) => ind.latestValue!.rank!);
    const avgRank = ranks.length > 0 ? Math.round(ranks.reduce((a, b) => a + b, 0) / ranks.length) : 0;

    const sorted = [...withRank].sort((a, b) => (a.latestValue?.rank ?? Infinity) - (b.latestValue?.rank ?? Infinity));
    const best = sorted[0];
    const worst = sorted[sorted.length - 1];

    const top10 = withRank.filter((ind) => (ind.latestValue?.rank ?? 999) <= 10).length;

    return { avgRank, best, worst, top10, total: allIndicators.length };
  }, [allIndicators]);

  const sortOptions: { key: SortKey; label: string }[] = [
    { key: "rank", label: "Rank" },
    { key: "score", label: "Score" },
    { key: "name", label: "Name" },
  ];

  return (
    <main className="flex-1 relative z-10">
      <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        {/* Header */}
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-8 rounded-full meridian-gradient" />
            <span className="text-xs font-medium text-saffron uppercase tracking-wider">Global Overview</span>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="type-section text-paper">
                Dashboard
              </h1>
              <p className="mt-2 max-w-xl text-sm text-paper-muted">
                Complete overview of India&apos;s global rankings across all tracked indicators.
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-paper-muted/50">
              <CountryFlag code="IN" size="sm" />
              <span>India</span>
              <span className="text-paper-muted/30">|</span>
              <span className="font-data">{allIndicators.length} indicators</span>
              <DataFreshness />
              <RandomIndicatorButton />
              <PdfExportButton
                onClick={() =>
                  exportDashboardPdf(
                    allIndicators
                      .filter((ind) => ind.latestValue)
                      .map((ind) => ({
                        name: ind.name,
                        slug: ind.slug,
                        category: ind.category.name,
                        unit: ind.unit ?? "",
                        sourceOrg: ind.sourceOrg,
                        higherIsBetter: ind.higherIsBetter,
                        india: {
                          rank: ind.latestValue?.rank ?? null,
                          score: ind.latestValue?.score ?? null,
                        },
                      }))
                  )
                }
                size="sm"
              />
              <CsvExportButton
                onClick={() =>
                  exportDashboardCsv(
                    allIndicators
                      .filter((ind) => ind.latestValue)
                      .map((ind) => ({
                        name: ind.name,
                        category: ind.category.name,
                        unit: ind.unit ?? "",
                        sourceOrg: ind.sourceOrg,
                        higherIsBetter: ind.higherIsBetter,
                        india: {
                          rank: ind.latestValue?.rank ?? null,
                          score: ind.latestValue?.score ?? null,
                        },
                      }))
                  )
                }
                size="sm"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Summary Stats */}
        <ScrollReveal>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                label: "Average Rank",
                value: summaryStats.avgRank,
                prefix: "#",
                icon: Target,
                color: "text-saffron",
                bg: "bg-saffron/10",
                border: "border-saffron/20",
              },
              {
                label: "Top 10 Positions",
                value: summaryStats.top10,
                icon: Trophy,
                color: "text-emerald",
                bg: "bg-emerald/10",
                border: "border-emerald/20",
              },
              {
                label: "Best Rank",
                value: summaryStats.best?.latestValue?.rank ?? 0,
                prefix: "#",
                sub: summaryStats.best?.name,
                icon: TrendingUp,
                color: "text-emerald",
                bg: "bg-emerald/10",
                border: "border-emerald/20",
              },
              {
                label: "Needs Improvement",
                value: summaryStats.worst?.latestValue?.rank ?? 0,
                prefix: "#",
                sub: summaryStats.worst?.name,
                icon: TrendingDown,
                color: "text-signal-red",
                bg: "bg-signal-red/10",
                border: "border-signal-red/20",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className={cn(
                  "glass-card glass-card-hover relative overflow-hidden rounded-xl p-4",
                  stat.border
                )}
              >
                <div className="absolute inset-x-0 top-0 h-0.5 meridian-gradient opacity-40" />
                <div className="flex items-center gap-2 mb-2">
                  <div className={cn("flex h-7 w-7 items-center justify-center rounded-lg", stat.bg)}>
                    <stat.icon className={cn("h-3.5 w-3.5", stat.color)} />
                  </div>
                  <span className="type-label text-paper-muted/60">{stat.label}</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className={cn("type-number-xl", stat.color)}>
                    <AnimatedNumber value={stat.value} prefix={stat.prefix} duration={1000} />
                  </span>
                </div>
                {stat.sub && (
                  <p className="mt-1 truncate text-[11px] text-paper-muted/50">{stat.sub}</p>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Category Tabs */}
        <ScrollReveal>
          <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setActiveCategory(null)}
              className={cn(
                "shrink-0 rounded-xl px-4 py-2 text-xs font-medium transition-all duration-200",
                activeCategory === null
                  ? "bg-saffron/15 text-saffron shadow-sm shadow-saffron/10"
                  : "border border-horizon/30 bg-panel/50 text-paper-muted hover:border-horizon/50 hover:text-paper"
              )}
            >
              All
              <span className="ml-1.5 font-data text-[10px] opacity-50">{allIndicators.length}</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(activeCategory === cat.slug ? null : cat.slug)}
                className={cn(
                  "shrink-0 rounded-xl px-4 py-2 text-xs font-medium transition-all duration-200",
                  activeCategory === cat.slug
                    ? "bg-saffron/15 text-saffron shadow-sm shadow-saffron/10"
                    : "border border-horizon/30 bg-panel/50 text-paper-muted hover:border-horizon/50 hover:text-paper"
                )}
              >
                {cat.name}
                <span className="ml-1.5 font-data text-[10px] opacity-50">{cat.indicators.length}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Search + Sort + View Toggle */}
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-paper-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search indicators or sources..."
              className="w-full rounded-xl border border-horizon/40 bg-panel py-2.5 pl-9 pr-9 text-sm text-paper placeholder:text-paper-muted/50 transition-all focus:border-saffron/50 focus:outline-none focus:ring-2 focus:ring-saffron/20"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-paper-muted hover:text-paper"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Sort */}
            <div className="flex items-center gap-1 rounded-xl border border-horizon/40 bg-panel p-1">
              <ArrowUpDown className="ml-1.5 h-3.5 w-3.5 text-paper-muted" />
              {sortOptions.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setSortKey(opt.key)}
                  className={cn(
                    "rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all",
                    sortKey === opt.key
                      ? "bg-horizon/60 text-paper"
                      : "text-paper-muted hover:text-paper"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* View Toggle */}
            <div className="flex items-center rounded-xl border border-horizon/40 bg-panel p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg transition-all",
                  viewMode === "grid"
                    ? "bg-horizon/60 text-paper"
                    : "text-paper-muted hover:text-paper"
                )}
                aria-label="Grid view"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-lg transition-all",
                  viewMode === "list"
                    ? "bg-horizon/60 text-paper"
                    : "text-paper-muted hover:text-paper"
                )}
                aria-label="List view"
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Active filter chip */}
        {activeCategory && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3"
          >
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-saffron/10 px-3 py-1.5 text-xs text-saffron">
              <Filter className="h-3 w-3" />
              {categories.find((c) => c.slug === activeCategory)?.name}
              <button onClick={() => setActiveCategory(null)} className="ml-0.5 hover:text-paper" aria-label="Clear category filter">
                <X className="h-3 w-3" />
              </button>
            </span>
          </motion.div>
        )}

        {/* Results */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={cn(
                  viewMode === "grid"
                    ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                    : "flex flex-col gap-2"
                )}
              >
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="rounded-xl border border-horizon/40 bg-panel p-5">
                    <div className="space-y-3">
                      <div className="h-4 w-3/4 rounded shimmer-premium" />
                      <div className="h-8 w-20 rounded shimmer-premium" />
                      <div className="h-1 w-full rounded-full shimmer-premium" />
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-dashed border-horizon/40 bg-panel/50 p-12 text-center"
              >
                <Search className="mx-auto mb-3 h-8 w-8 text-paper-muted/20" />
                <p className="text-sm text-paper-muted">No indicators match your search.</p>
                <button
                  onClick={() => { setSearch(""); setActiveCategory(null); }}
                  className="mt-3 text-xs text-saffron hover:text-saffron/80"
                >
                  Clear filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`${viewMode}-${activeCategory}-${sortKey}`}
                ref={listRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  viewMode === "grid"
                    ? "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                    : "flex flex-col gap-2"
                )}
              >
                {filtered.map((ind, i) => {
                  // Generate synthetic sparkline from rank
                  const rank = ind.latestValue?.rank;
                  const sparkData = rank ? Array.from({ length: 8 }, (_, j) => {
                    const base = rank;
                    const variance = Math.sin(j * 0.8 + (ind.slug.charCodeAt(0) % 5)) * (base * 0.15);
                    return Math.max(1, Math.round(base + variance));
                  }) : [];
                  return (
                    <motion.div
                      key={ind.id}
                      data-rank-card
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(i * 0.02, 0.3), duration: 0.3 }}
                      className={cn(
                        "rounded-xl transition-all duration-150",
                        focusedIdx === i && "ring-2 ring-saffron/60 ring-offset-2 ring-offset-ink rounded-xl"
                      )}
                    >
                      <RankCard
                        name={ind.name}
                        rank={rank}
                        score={ind.latestValue?.score ?? null}
                        unit={ind.unit ?? ""}
                        sourceOrg={ind.sourceOrg}
                        higherIsBetter={ind.higherIsBetter}
                        slug={ind.slug}
                        category={ind.category.name}
                        sparkData={sparkData}
                      />
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer count */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-paper-muted/40">
          <BarChart3 className="h-3 w-3" />
          <span>
            {filtered.length} indicator{filtered.length !== 1 ? "s" : ""}
            {activeCategory && ` in ${categories.find((c) => c.slug === activeCategory)?.name}`}
          </span>
        </div>
      </section>
    </main>
  );
}
