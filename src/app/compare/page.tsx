"use client";

import { useEffect, useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Legend,
  CartesianGrid,
} from "recharts";
import { cn } from "@/lib/utils";
import { Search, X, Plus } from "lucide-react";

interface CountryValue {
  country: { name: string; code: string; flag: string | null };
  rank: number | null;
  score: number | null;
  year: number;
}

interface CompareIndicator {
  id: string;
  name: string;
  slug: string;
  unit: string | null;
  higherIsBetter: boolean;
  category: { name: string; slug: string };
  values: CountryValue[];
}

const POPULAR_COUNTRIES = [
  { code: "US", name: "United States", flag: "\u{1F1FA}\u{1F1F8}" },
  { code: "CN", name: "China", flag: "\u{1F1E8}\u{1F1F3}" },
  { code: "GB", name: "United Kingdom", flag: "\u{1F1EC}\u{1F1E7}" },
  { code: "DE", name: "Germany", flag: "\u{1F1E9}\u{1F1EA}" },
  { code: "JP", name: "Japan", flag: "\u{1F1EF}\u{1F1F5}" },
  { code: "BR", name: "Brazil", flag: "\u{1F1E7}\u{1F1F7}" },
  { code: "IN", name: "India", flag: "\u{1F1EE}\u{1F1F3}" },
  { code: "AU", name: "Australia", flag: "\u{1F1E6}\u{1F1FA}" },
  { code: "CA", name: "Canada", flag: "\u{1F1E8}\u{1F1E6}" },
  { code: "FR", name: "France", flag: "\u{1F1EB}\u{1F1F7}" },
  { code: "KR", name: "South Korea", flag: "\u{1F1F0}\u{1F1F7}" },
  { code: "ZA", name: "South Africa", flag: "\u{1F1FF}\u{1F1E6}" },
];

const COLORS = ["#E8973B", "#2FA88A", "#D65A5A", "#F5F1E8"];

export default function ComparePage() {
  const [selectedCodes, setSelectedCodes] = useState<string[]>(["IN", "US"]);
  const [indicators, setIndicators] = useState<CompareIndicator[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [initialLoad, setInitialLoad] = useState(true);

  const codesParam = selectedCodes.join(",");

  useEffect(() => {
    if (selectedCodes.length === 0) return;
    let cancelled = false;

    fetch(`/api/compare?codes=${codesParam}`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) {
          setIndicators(Array.isArray(data) ? data : []);
          setInitialLoad(false);
        }
      })
      .catch(() => {
        if (!cancelled) setInitialLoad(false);
      });

    return () => {
      cancelled = true;
    };
  }, [codesParam, selectedCodes.length]);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    indicators.forEach((ind) => map.set(ind.category.slug, ind.category.name));
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [indicators]);

  const filteredIndicators = useMemo(() => {
    if (categoryFilter) {
      return indicators.filter((ind) => ind.category.slug === categoryFilter);
    }
    return indicators;
  }, [indicators, categoryFilter]);

  const barData = useMemo(() => {
    return filteredIndicators.slice(0, 12).map((ind) => {
      const entry: Record<string, string | number | null> = {
        name: ind.name.length > 20 ? ind.name.slice(0, 20) + "..." : ind.name,
      };
      selectedCodes.forEach((code) => {
        const val = ind.values.find((v) => v.country.code === code);
        entry[code] = val?.score ?? null;
      });
      return entry;
    });
  }, [filteredIndicators, selectedCodes]);

  const radarData = useMemo(() => {
    const catScores = new Map<string, Map<string, number[]>>();
    filteredIndicators.forEach((ind) => {
      if (!catScores.has(ind.category.slug)) {
        catScores.set(ind.category.slug, new Map());
      }
      const catMap = catScores.get(ind.category.slug)!;
      ind.values.forEach((v) => {
        if (v.score === null) return;
        if (!catMap.has(v.country.code)) catMap.set(v.country.code, []);
        catMap.get(v.country.code)!.push(v.score);
      });
    });

    return Array.from(catScores.entries()).map(([slug, countryMap]) => {
      const entry: Record<string, string | number> = { category: slug };
      countryMap.forEach((scores, code) => {
        const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
        entry[code] = Math.round(avg * 100) / 100;
      });
      selectedCodes.forEach((code) => {
        if (!(code in entry)) entry[code] = 0;
      });
      return entry;
    });
  }, [filteredIndicators, selectedCodes]);

  const removeCountry = (code: string) => {
    setSelectedCodes((prev) => prev.filter((c) => c !== code));
  };

  const addCountry = (code: string) => {
    if (selectedCodes.length >= 4) return;
    if (selectedCodes.includes(code)) return;
    setSelectedCodes((prev) => [...prev, code]);
    setSearchOpen(false);
    setSearchQuery("");
  };

  const availableCountries = POPULAR_COUNTRIES.filter(
    (c) => !selectedCodes.includes(c.code) &&
      (searchQuery === "" || c.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <>
      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-6 py-10 md:py-14">
          <h1 className="font-heading text-3xl font-bold tracking-tight text-paper md:text-4xl">
            Compare Countries
          </h1>
          <p className="mt-2 max-w-xl text-sm text-paper-muted">
            Select up to 4 countries to compare side-by-side across all indicators.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            {selectedCodes.map((code) => {
              const country = POPULAR_COUNTRIES.find((c) => c.code === code);
              return (
                <span
                  key={code}
                  className="inline-flex items-center gap-1.5 rounded-full border border-saffron/30 bg-saffron/10 px-3 py-1.5 text-sm font-medium text-saffron"
                >
                  {country?.flag} {country?.name ?? code}
                  <button
                    onClick={() => removeCountry(code)}
                    className="ml-0.5 rounded-full p-0.5 transition-colors hover:bg-saffron/20"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              );
            })}

            {selectedCodes.length < 4 && (
              <div className="relative">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="inline-flex items-center gap-1 rounded-full border border-horizon/40 bg-panel px-3 py-1.5 text-sm text-paper-muted transition-colors hover:border-emerald/30 hover:text-paper"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add country
                </button>

                {searchOpen && (
                  <div className="absolute left-0 top-full z-50 mt-2 w-64 rounded-xl border border-horizon/40 bg-panel p-3 shadow-xl shadow-ink/50">
                    <div className="relative mb-2">
                      <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-paper-muted" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search..."
                        autoFocus
                        className="w-full rounded-lg border border-horizon/40 bg-ink py-2 pl-8 pr-3 text-sm text-paper placeholder:text-paper-muted/50 focus:outline-none"
                      />
                    </div>
                    <div className="max-h-48 overflow-y-auto">
                      {availableCountries.map((c) => (
                        <button
                          key={c.code}
                          onClick={() => addCountry(c.code)}
                          className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm text-paper transition-colors hover:bg-horizon/40"
                        >
                          <span>{c.flag}</span>
                          <span>{c.name}</span>
                        </button>
                      ))}
                      {availableCountries.length === 0 && (
                        <p className="px-2 py-3 text-xs text-paper-muted">
                          No results found.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              onClick={() => setCategoryFilter(null)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                categoryFilter === null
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
                  setCategoryFilter(categoryFilter === cat.slug ? null : cat.slug)
                }
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
                  categoryFilter === cat.slug
                    ? "bg-saffron/15 text-saffron"
                    : "text-paper-muted hover:bg-horizon/30 hover:text-paper"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {initialLoad ? (
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse rounded-xl border border-horizon/40 bg-panel p-6"
                >
                  <div className="h-6 w-48 rounded bg-horizon/40" />
                  <div className="mt-4 h-64 rounded bg-horizon/30" />
                </div>
              ))}
            </div>
          ) : selectedCodes.length === 0 ? (
            <div className="mt-10 rounded-xl border border-horizon/40 bg-panel p-12 text-center">
              <p className="text-sm text-paper-muted">
                Select at least one country to start comparing.
              </p>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-xl border border-horizon/40 bg-panel p-6">
                <h2 className="mb-4 font-heading text-lg font-semibold text-paper">
                  Score Comparison
                </h2>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={barData} layout="vertical" margin={{ left: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1C2B45" />
                    <XAxis type="number" stroke="#F5F1E8cc" tick={{ fontSize: 11 }} />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={140}
                      stroke="#F5F1E8cc"
                      tick={{ fontSize: 11 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#121B2E",
                        border: "1px solid #1C2B45",
                        borderRadius: 8,
                        color: "#F5F1E8",
                        fontSize: 12,
                      }}
                    />
                    <Legend
                      wrapperStyle={{ fontSize: 12, color: "#F5F1E8cc" }}
                    />
                    {selectedCodes.map((code, i) => {
                      const country = POPULAR_COUNTRIES.find((c) => c.code === code);
                      return (
                        <Bar
                          key={code}
                          dataKey={code}
                          name={country?.name ?? code}
                          fill={COLORS[i % COLORS.length]}
                          radius={[0, 4, 4, 0]}
                        />
                      );
                    })}
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="rounded-xl border border-horizon/40 bg-panel p-6">
                <h2 className="mb-4 font-heading text-lg font-semibold text-paper">
                  Category Radar
                </h2>
                <ResponsiveContainer width="100%" height={400}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#1C2B45" />
                    <PolarAngleAxis
                      dataKey="category"
                      stroke="#F5F1E8cc"
                      tick={{ fontSize: 10 }}
                    />
                    <PolarRadiusAxis
                      stroke="#1C2B45"
                      tick={{ fontSize: 10, fill: "#F5F1E8cc" }}
                    />
                    {selectedCodes.map((code, i) => {
                      const country = POPULAR_COUNTRIES.find((c) => c.code === code);
                      return (
                        <Radar
                          key={code}
                          name={country?.name ?? code}
                          dataKey={code}
                          stroke={COLORS[i % COLORS.length]}
                          fill={COLORS[i % COLORS.length]}
                          fillOpacity={0.15}
                        />
                      );
                    })}
                    <Legend
                      wrapperStyle={{ fontSize: 12, color: "#F5F1E8cc" }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#121B2E",
                        border: "1px solid #1C2B45",
                        borderRadius: 8,
                        color: "#F5F1E8",
                        fontSize: 12,
                      }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </section>
      </main>
    </>
  );
}
