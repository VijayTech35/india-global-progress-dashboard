"use client";

import { useEffect, useState, useMemo } from "react";
import { SourceBadge } from "@/components/shared/SourceBadge";
import { ConfidenceIndicator } from "@/components/shared/ConfidenceIndicator";
import { TrendArrow } from "@/components/dashboard/TrendArrow";
import { cn } from "@/lib/utils";
import { Search, ArrowUpDown, ArrowUp, ArrowDown, Minus } from "lucide-react";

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

type SortField = "rank" | "score" | "name" | "source" | "trend";
type SortDir = "asc" | "desc";

export default function ExplorerPage() {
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

    if (activeCategory) {
      result = result.filter((ind) => ind.category.slug === activeCategory);
    }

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
        case "rank":
          return (
            ((a.latestValue?.rank ?? Infinity) -
              (b.latestValue?.rank ?? Infinity)) *
            dir
          );
        case "score":
          return (
            ((b.latestValue?.score ?? -Infinity) -
              (a.latestValue?.score ?? -Infinity)) *
            dir
          );
        case "name":
          return a.name.localeCompare(b.name) * dir;
        case "source":
          return a.sourceOrg.localeCompare(b.sourceOrg) * dir;
        case "trend": {
          const order = { up: 1, flat: 0, down: -1 };
          const aVal = a.latestValue
            ? order[(a.latestValue.score ?? 0) > 0 ? "flat" : "flat"]
            : 0;
          const bVal = b.latestValue
            ? order[(b.latestValue.score ?? 0) > 0 ? "flat" : "flat"]
            : 0;
          return (aVal - bVal) * dir;
        }
        default:
          return 0;
      }
    });

    return result;
  }, [allIndicators, activeCategory, search, sortField, sortDir]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDir(field === "name" || field === "source" ? "asc" : "asc");
    }
  };

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="h-3 w-3 opacity-30" />;
    return sortDir === "asc" ? (
      <ArrowUp className="h-3 w-3 text-saffron" />
    ) : (
      <ArrowDown className="h-3 w-3 text-saffron" />
    );
  };

  const headers: { key: SortField; label: string; className?: string }[] = [
    { key: "rank", label: "Rank", className: "w-20" },
    { key: "name", label: "Indicator" },
    { key: "score", label: "Score", className: "w-24" },
    { key: "source", label: "Source", className: "w-36" },
    { key: "name", label: "Confidence", className: "w-28" },
    { key: "name", label: "Trend", className: "w-20" },
  ];

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-paper md:text-4xl">
          Indicator Explorer
        </h1>
        <p className="mt-2 max-w-xl text-sm text-paper-muted">
          Browse and sort all indicators with source links, confidence levels, and trend data.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
              activeCategory === null
                ? "bg-saffron/15 text-saffron"
                : "text-paper-muted hover:bg-horizon/30 hover:text-paper"
            )}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() =>
                setActiveCategory(
                  activeCategory === cat.slug ? null : cat.slug
                )
              }
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                activeCategory === cat.slug
                  ? "bg-saffron/15 text-saffron"
                  : "text-paper-muted hover:bg-horizon/30 hover:text-paper"
              )}
            >
              {cat.name}
              <span className="ml-1 opacity-50">{cat.indicators.length}</span>
            </button>
          ))}
        </div>

        <div className="relative mt-4 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-paper-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search indicators, sources..."
            className="w-full rounded-lg border border-horizon/40 bg-panel py-2.5 pl-9 pr-4 text-sm text-paper placeholder:text-paper-muted/50 focus:border-saffron/50 focus:outline-none focus:ring-1 focus:ring-saffron/30"
          />
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-horizon/40 bg-panel">
          {loading ? (
            <div className="p-8">
              <div className="space-y-3">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="flex animate-pulse items-center gap-4">
                    <div className="h-6 w-12 rounded bg-horizon/40" />
                    <div className="h-6 flex-1 rounded bg-horizon/30" />
                    <div className="h-6 w-16 rounded bg-horizon/40" />
                    <div className="h-6 w-24 rounded bg-horizon/30" />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-horizon/40">
                  {headers.map((h, i) => (
                    <th
                      key={i}
                      className={cn(
                        "px-4 py-3 font-medium text-paper-muted",
                        h.className
                      )}
                    >
                      <button
                        onClick={() => handleSort(h.key)}
                        className="inline-flex items-center gap-1 transition-colors hover:text-paper"
                      >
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
                    <td
                      colSpan={6}
                      className="px-4 py-12 text-center text-sm text-paper-muted"
                    >
                      No indicators found.
                    </td>
                  </tr>
                ) : (
                  filtered.map((ind) => (
                    <tr
                      key={ind.id}
                      className="border-b border-horizon/20 transition-colors last:border-0 hover:bg-horizon/10"
                    >
                      <td className="px-4 py-3">
                        <span className="font-heading text-lg font-bold text-saffron">
                          {ind.latestValue?.rank !== null &&
                          ind.latestValue?.rank !== undefined
                            ? `#${ind.latestValue.rank}`
                            : "\u2014"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-medium text-paper">
                          {ind.name}
                        </span>
                        <span className="ml-2 inline-block rounded bg-horizon/40 px-1.5 py-0.5 text-[10px] text-paper-muted">
                          {ind.category.name}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-data text-sm text-paper">
                        {ind.latestValue?.score !== null &&
                        ind.latestValue?.score !== undefined
                          ? ind.latestValue.score
                          : "\u2014"}
                        {ind.unit && ind.latestValue?.score !== null && (
                          <span className="ml-0.5 text-xs text-paper-muted">
                            {ind.unit}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <SourceBadge
                          organization={ind.sourceOrg}
                          url={ind.sourceUrl}
                        />
                      </td>
                      <td className="px-4 py-3">
                        {ind.latestValue?.confidence && (
                          <ConfidenceIndicator
                            level={ind.latestValue.confidence}
                          />
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {ind.latestValue?.score !== null &&
                        ind.latestValue?.score !== undefined ? (
                          <TrendArrow
                            trend={
                              ind.latestValue.score > 50
                                ? "up"
                                : ind.latestValue.score < 30
                                  ? "down"
                                  : "flat"
                            }
                          />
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
