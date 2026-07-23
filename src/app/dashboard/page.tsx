"use client";

import { useEffect, useState, useMemo } from "react";
import { RankCard } from "@/components/dashboard/RankCard";
import { cn } from "@/lib/utils";
import { Search, ArrowUpDown } from "lucide-react";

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
  }[];
}

type SortKey = "rank" | "score" | "name";

export default function DashboardPage() {
  const [categories, setCategories] = useState<
    { id: string; name: string; slug: string; indicators: IndicatorData[] }[]
  >([]);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("rank");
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
          ind.sourceOrg.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      switch (sortKey) {
        case "rank":
          return (
            (a.latestValue?.rank ?? Infinity) -
            (b.latestValue?.rank ?? Infinity)
          );
        case "score":
          return (
            (b.latestValue?.score ?? -Infinity) -
            (a.latestValue?.score ?? -Infinity)
          );
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return result;
  }, [allIndicators, activeCategory, search, sortKey]);

  const sortOptions: { key: SortKey; label: string }[] = [
    { key: "rank", label: "Rank" },
    { key: "score", label: "Score" },
    { key: "name", label: "Name" },
  ];

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-paper md:text-4xl">
          Dashboard
        </h1>
        <p className="mt-2 max-w-xl text-sm text-paper-muted">
          Complete overview of India&apos;s global rankings across all tracked indicators.
        </p>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-start">
          <aside className="flex shrink-0 flex-row flex-wrap gap-2 lg:w-56 lg:flex-col">
            <button
              onClick={() => setActiveCategory(null)}
              className={cn(
                "rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors",
                activeCategory === null
                  ? "bg-saffron/15 text-saffron"
                  : "text-paper-muted hover:bg-horizon/30 hover:text-paper"
              )}
            >
              All Categories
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
                  "rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors",
                  activeCategory === cat.slug
                    ? "bg-saffron/15 text-saffron"
                    : "text-paper-muted hover:bg-horizon/30 hover:text-paper"
                )}
              >
                {cat.name}
                <span className="ml-1.5 text-xs opacity-50">
                  {cat.indicators.length}
                </span>
              </button>
            ))}
          </aside>

          <div className="flex-1 min-w-0">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-paper-muted" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search indicators or sources..."
                  className="w-full rounded-lg border border-horizon/40 bg-panel py-2.5 pl-9 pr-4 text-sm text-paper placeholder:text-paper-muted/50 focus:border-saffron/50 focus:outline-none focus:ring-1 focus:ring-saffron/30"
                />
              </div>

              <div className="flex items-center gap-1 rounded-lg border border-horizon/40 bg-panel p-1">
                <ArrowUpDown className="ml-2 h-3.5 w-3.5 text-paper-muted" />
                {sortOptions.map((opt) => (
                  <button
                    key={opt.key}
                    onClick={() => setSortKey(opt.key)}
                    className={cn(
                      "rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                      sortKey === opt.key
                        ? "bg-horizon/60 text-paper"
                        : "text-paper-muted hover:text-paper"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="animate-pulse rounded-xl border border-horizon/40 bg-panel p-5"
                  >
                    <div className="h-4 w-3/4 rounded bg-horizon/40" />
                    <div className="mt-4 h-10 w-20 rounded bg-horizon/40" />
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-xl border border-horizon/40 bg-panel p-12 text-center">
                <p className="text-sm text-paper-muted">
                  No indicators match your search.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((ind) => (
                  <RankCard
                    key={ind.id}
                    name={ind.name}
                    rank={ind.latestValue?.rank ?? null}
                    score={ind.latestValue?.score ?? null}
                    unit={ind.unit ?? ""}
                    sourceOrg={ind.sourceOrg}
                    higherIsBetter={ind.higherIsBetter}
                    slug={ind.slug}
                  />
                ))}
              </div>
            )}

            <p className="mt-6 text-center text-xs text-paper-muted/50">
              {filtered.length} indicator{filtered.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
