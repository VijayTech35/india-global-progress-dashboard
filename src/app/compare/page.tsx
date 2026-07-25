"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { useChartColors } from "@/lib/hooks/useChartColors";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Legend, CartesianGrid, ScatterChart, Scatter, Cell, ReferenceLine, LabelList,
} from "recharts";
import { cn } from "@/lib/utils";
import { CountryFlag } from "@/components/shared/CountryFlag";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { AISummary } from "@/components/shared/AISummary";
import { TwitterShareButton } from "@/components/shared/TwitterShareButton";
import { ComparisonPrintButton } from "@/components/shared/ComparisonPrintButton";
import {
  Search, X, Plus, Globe2, BarChart3, Trophy, Zap,
  ChevronDown, Swords, Target, Activity, Grid3X3,
} from "lucide-react";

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

const COLORS = ["#E8973B", "#2FA88A", "#D65A5A", "#7C9BF2"];

const PRESETS = [
  { label: "BRICS vs G7", codes: ["IN", "CN", "BR", "US"] },
  { label: "Asia Pacific", codes: ["IN", "CN", "JP", "KR"] },
  { label: "Developing vs Developed", codes: ["IN", "BR", "US", "DE"] },
];

type ChartView = "bar" | "radar" | "scatter";

export default function ComparePage() {
  usePageTitle("Compare Countries");
  const [selectedCodes, setSelectedCodes] = useState<string[]>(["IN", "US"]);
  const [indicators, setIndicators] = useState<CompareIndicator[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [initialLoad, setInitialLoad] = useState(true);
  const [chartView, setChartView] = useState<ChartView>("bar");
  const [showGlobalAvg, setShowGlobalAvg] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const chartColors = useChartColors();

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
      .catch(() => { if (!cancelled) setInitialLoad(false); });
    return () => { cancelled = true; };
  }, [codesParam, selectedCodes.length]);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    indicators.forEach((ind) => map.set(ind.category.slug, ind.category.name));
    return Array.from(map.entries()).map(([slug, name]) => ({ slug, name }));
  }, [indicators]);

  const filteredIndicators = useMemo(() => {
    if (categoryFilter) return indicators.filter((ind) => ind.category.slug === categoryFilter);
    return indicators;
  }, [indicators, categoryFilter]);

  // Summary stats per country
  const countryStats = useMemo(() => {
    const stats: Record<string, { avgRank: number; avgScore: number; wins: number; total: number; indicatorCount: number }> = {};
    selectedCodes.forEach((code) => {
      let rankSum = 0, rankCount = 0, scoreSum = 0, scoreCount = 0, wins = 0;
      filteredIndicators.forEach((ind) => {
        const val = ind.values.find((v) => v.country.code === code);
        if (val?.rank != null) { rankSum += val.rank; rankCount++; }
        if (val?.score != null) { scoreSum += val.score; scoreCount++; }
      });
      // Count wins against other selected countries
      filteredIndicators.forEach((ind) => {
        const myVal = ind.values.find((v) => v.country.code === code);
        if (!myVal || myVal.score == null) return;
        const othersBetter = selectedCodes.some((other) => {
          if (other === code) return false;
          const otherVal = ind.values.find((v) => v.country.code === other);
          return otherVal?.score != null && (ind.higherIsBetter ? otherVal.score > myVal.score! : otherVal.score < myVal.score!);
        });
        if (!othersBetter) wins++;
      });
      stats[code] = {
        avgRank: rankCount > 0 ? Math.round(rankSum / rankCount) : 0,
        avgScore: scoreCount > 0 ? Math.round((scoreSum / scoreCount) * 10) / 10 : 0,
        wins,
        total: filteredIndicators.length,
        indicatorCount: filteredIndicators.length,
      };
    });
    return stats;
  }, [filteredIndicators, selectedCodes]);

  // Category scores for animated bars
  const categoryBars = useMemo(() => {
    return categories.map((cat) => {
      const entry: Record<string, string | number> = { name: cat.name, slug: cat.slug };
      selectedCodes.forEach((code) => {
        const catIndicators = filteredIndicators.filter((ind) => ind.category.slug === cat.slug);
        const scores = catIndicators.map((ind) => {
          const val = ind.values.find((v) => v.country.code === code);
          return val?.score ?? null;
        }).filter((s): s is number => s !== null);
        entry[code] = scores.length > 0 ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 : 0;
      });
      return entry;
    });
  }, [categories, filteredIndicators, selectedCodes]);

  const barData = useMemo(() => {
    return filteredIndicators.slice(0, 15).map((ind) => {
      const entry: Record<string, string | number | null> = {
        name: ind.name.length > 22 ? ind.name.slice(0, 22) + "..." : ind.name,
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
    const catNameMap = new Map<string, string>();
    filteredIndicators.forEach((ind) => {
      catNameMap.set(ind.category.slug, ind.category.name);
      if (!catScores.has(ind.category.slug)) catScores.set(ind.category.slug, new Map());
      const catMap = catScores.get(ind.category.slug)!;
      ind.values.forEach((v) => {
        if (v.score === null) return;
        if (!catMap.has(v.country.code)) catMap.set(v.country.code, []);
        catMap.get(v.country.code)!.push(v.score);
      });
    });
    return Array.from(catScores.entries()).map(([slug, countryMap]) => {
      const entry: Record<string, string | number> = { category: catNameMap.get(slug) ?? slug };
      countryMap.forEach((scores, code) => {
        entry[code] = Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) / 100;
      });
      selectedCodes.forEach((code) => { if (!(code in entry)) entry[code] = 0; });
      return entry;
    });
  }, [filteredIndicators, selectedCodes]);

  // Global average data for reference lines
  const globalAvgBarData = useMemo(() => {
    return filteredIndicators.slice(0, 15).map((ind) => {
      const scores = ind.values.filter((v) => v.score !== null).map((v) => v.score!);
      return {
        name: ind.name.length > 22 ? ind.name.slice(0, 22) + "..." : ind.name,
        globalAvg: scores.length > 0 ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 10) / 10 : null,
      };
    });
  }, [filteredIndicators]);

  const globalAvgRadarData = useMemo(() => {
    const catScores = new Map<string, number[]>();
    const catNameMap = new Map<string, string>();
    filteredIndicators.forEach((ind) => {
      catNameMap.set(ind.category.slug, ind.category.name);
      ind.values.forEach((v) => {
        if (v.score === null) return;
        if (!catScores.has(ind.category.slug)) catScores.set(ind.category.slug, []);
        catScores.get(ind.category.slug)!.push(v.score);
      });
    });
    return Array.from(catScores.entries()).map(([slug, scores]) => ({
      category: catNameMap.get(slug) ?? slug,
      globalAvg: Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) / 100,
    }));
  }, [filteredIndicators]);

  // Per-indicator comparison for scatter + insights
  const comparisonPairs = useMemo(() => {
    if (selectedCodes.length < 2) return [];
    const [codeA, codeB] = selectedCodes;
    return filteredIndicators
      .filter((ind) => {
        const vA = ind.values.find((v) => v.country.code === codeA);
        const vB = ind.values.find((v) => v.country.code === codeB);
        return vA?.score != null && vB?.score != null;
      })
      .map((ind) => {
        const vA = ind.values.find((v) => v.country.code === codeA)!;
        const vB = ind.values.find((v) => v.country.code === codeB)!;
        return {
          name: ind.name.length > 25 ? ind.name.slice(0, 25) + "..." : ind.name,
          fullName: ind.name,
          category: ind.category.name,
          [codeA]: vA.score!,
          [codeB]: vB.score!,
        };
      });
  }, [filteredIndicators, selectedCodes]);

  const scatterData = useMemo(() => {
    return comparisonPairs.map((p) => ({
      name: p.name,
      [selectedCodes[0]]: p[selectedCodes[0]],
      [selectedCodes[1]]: p[selectedCodes[1]],
    }));
  }, [comparisonPairs, selectedCodes]);

  // Category color map for scatter
  const categoryColorMap = useMemo(() => {
    const cats = [...new Set(comparisonPairs.map((p) => p.category))];
    const palette = ["#E8973B", "#2FA88A", "#D65A5A", "#7C9BF2", "#CE93D8", "#4FC3F7", "#4CAF50", "#FFB74D", "#E86B8A", "#80CBC4"];
    const map = new Map<string, string>();
    cats.forEach((cat, i) => map.set(cat, palette[i % palette.length]));
    return map;
  }, [comparisonPairs]);

  // Insight: which country leads more
  const insight = useMemo(() => {
    if (selectedCodes.length < 2 || comparisonPairs.length === 0) return null;
    const [codeA, codeB] = selectedCodes;
    let winsA = 0, winsB = 0;
    comparisonPairs.forEach((p) => {
      if (p[codeA] > p[codeB]) winsA++;
      else if (p[codeB] > p[codeA]) winsB++;
    });
    return { codeA, codeB, winsA, winsB, total: comparisonPairs.length };
  }, [comparisonPairs, selectedCodes]);

  const removeCountry = useCallback((code: string) => {
    setSelectedCodes((prev) => prev.filter((c) => c !== code));
  }, []);

  const addCountry = useCallback((code: string) => {
    if (selectedCodes.length >= 4 || selectedCodes.includes(code)) return;
    setSelectedCodes((prev) => [...prev, code]);
    setSearchOpen(false);
    setSearchQuery("");
  }, [selectedCodes]);

  const applyPreset = useCallback((codes: string[]) => {
    setSelectedCodes(codes);
    setCategoryFilter(null);
  }, []);

  const availableCountries = POPULAR_COUNTRIES.filter(
    (c) => !selectedCodes.includes(c.code) &&
      (searchQuery === "" || c.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const getCountryName = (code: string) => POPULAR_COUNTRIES.find((c) => c.code === code)?.name ?? code;

  return (
    <main className="flex-1">
      <section className="mx-auto max-w-7xl px-6 py-8 md:py-12">
        <Breadcrumb items={[{ label: "Compare" }]} />

        {/* Header */}
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-1">
            <div className="h-1 w-8 rounded-full meridian-gradient" />
            <span className="type-label text-saffron">Head to Head</span>
          </div>
          <h1 className="type-section text-paper">Compare Countries</h1>
          <p className="mt-1 max-w-xl text-sm text-paper-muted">
            Select up to 4 countries to compare side-by-side across all indicators.
          </p>
        </ScrollReveal>

        {/* Presets */}
        <ScrollReveal>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-paper-muted/40 mr-1">Quick:</span>
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                onClick={() => applyPreset(preset.codes)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-horizon/20 bg-horizon/5 px-3 py-1.5 text-[11px] text-paper-muted/60 transition-all hover:border-saffron/30 hover:bg-saffron/5 hover:text-saffron"
              >
                <Zap className="h-3 w-3" />
                {preset.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Country Selector */}
        <ScrollReveal>
          <div className="mt-5">
            <div className="mb-2.5 flex items-center gap-2">
              <Swords className="h-3.5 w-3.5 text-saffron/50" />
              <span className="type-label text-paper-muted/50">Combatants</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <AnimatePresence mode="popLayout">
                {selectedCodes.map((code, idx) => {
                  const country = POPULAR_COUNTRIES.find((c) => c.code === code);
                  const stats = countryStats[code];
                  return (
                    <motion.div
                      key={code}
                      layout
                      initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.8, x: -20 }}
                      className="group relative"
                    >
                      <div
                        className="flex items-center gap-2.5 rounded-xl border px-4 py-2.5 transition-all duration-200 hover:shadow-lg"
                        style={{
                          borderColor: COLORS[idx] + "40",
                          backgroundColor: COLORS[idx] + "0D",
                          boxShadow: `0 0 0 0 ${COLORS[idx]}00`,
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 4px 20px -4px ${COLORS[idx]}25`; }}
                        onMouseLeave={(e) => { e.currentTarget.style.boxShadow = `0 0 0 0 ${COLORS[idx]}00`; }}
                      >
                        <span
                          className="flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-bold text-ink"
                          style={{ backgroundColor: COLORS[idx] }}
                        >
                          {idx + 1}
                        </span>
                        <CountryFlag code={code} size="md" />
                        <div className="text-left">
                          <div className="text-sm font-medium text-paper">{country?.name ?? code}</div>
                          {stats && (
                            <div className="text-[10px] text-paper-muted/50">
                              Rank #{stats.avgRank} &middot; {stats.wins}/{stats.total} wins
                            </div>
                          )}
                        </div>
                        {selectedCodes.length > 1 && (
                          <button
                            onClick={() => removeCountry(code)}
                            className="ml-1 rounded-lg p-1 text-paper-muted/30 transition-all hover:bg-white/10 hover:text-signal-red"
                            aria-label={`Remove ${country?.name ?? code}`}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>

              {selectedCodes.length < 4 && (
                <div className="relative">
                  <button
                    onClick={() => setSearchOpen(!searchOpen)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-horizon/30 bg-panel/30 px-4 py-2.5 text-sm text-paper-muted transition-all hover:border-emerald/40 hover:bg-emerald/5 hover:text-paper"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span className="text-xs">{4 - selectedCodes.length} slots</span>
                  </button>

                  <AnimatePresence>
                    {searchOpen && (
                      <>
                        <motion.div
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                          className="fixed inset-0 z-40"
                          onClick={() => setSearchOpen(false)}
                        />
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.96 }}
                          className="absolute left-0 top-full z-50 mt-2 w-80 rounded-xl border border-horizon/40 bg-panel p-3 shadow-2xl shadow-ink/60 backdrop-blur-xl"
                        >
                          <div className="relative mb-3">
                            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-saffron/50" />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder="Search countries..."
                              autoFocus
                              className="input-premium !py-2 !pl-9 !pr-3 !text-xs"
                              aria-label="Search countries"
                            />
                          </div>
                          <div className="max-h-56 overflow-y-auto custom-scrollbar space-y-0.5">
                            {availableCountries.map((c) => (
                              <button
                                key={c.code}
                                onClick={() => addCountry(c.code)}
                                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-paper transition-colors hover:bg-horizon/30"
                              >
                                <CountryFlag code={c.code} size="sm" />
                                <span>{c.name}</span>
                                <span className="ml-auto text-[10px] text-paper-muted/30">{c.code}</span>
                              </button>
                            ))}
                            {availableCountries.length === 0 && (
                              <p className="px-3 py-4 text-center text-xs text-paper-muted">No results found.</p>
                            )}
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* VS Hero — only when 2+ countries */}
        {selectedCodes.length >= 2 && !initialLoad && (
          <ScrollReveal>
            <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {selectedCodes.slice(0, 4).map((code, idx) => {
                const stats = countryStats[code];
                if (!stats) return null;
                const isWinner = stats.wins === Math.max(...Object.values(countryStats).map((s) => s.wins));
                return (
                  <motion.div
                    key={code}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className={cn(
                      "relative glass-card rounded-xl p-4 overflow-hidden transition-all duration-300",
                      isWinner && "ring-1 ring-saffron/30"
                    )}
                  >
                    {isWinner && (
                      <div className="absolute top-2 right-2">
                        <Trophy className="h-4 w-4 text-saffron animate-[bounce_2s_infinite]" />
                      </div>
                    )}
                    <div className="flex items-center gap-2 mb-3">
                      <CountryFlag code={code} size="md" />
                      <div>
                        <div className="text-sm font-bold text-paper">{getCountryName(code)}</div>
                        <div className="text-[10px] text-paper-muted/40">#{stats.avgRank} avg rank</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-lg bg-horizon/10 px-2.5 py-1.5">
                        <div className="text-[10px] text-paper-muted/40">Score</div>
                        <div className="font-data text-sm font-bold text-paper">{stats.avgScore}</div>
                      </div>
                      <div className="rounded-lg bg-horizon/10 px-2.5 py-1.5">
                        <div className="text-[10px] text-paper-muted/40">Wins</div>
                        <div className="font-data text-sm font-bold text-saffron">{stats.wins}<span className="text-paper-muted/30">/{stats.total}</span></div>
                      </div>
                    </div>
                    {/* Win bar */}
                    <div className="mt-3 h-1 w-full rounded-full bg-horizon/15 overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: COLORS[idx] }}
                        initial={{ width: 0 }}
                        animate={{ width: `${stats.total > 0 ? (stats.wins / stats.total) * 100 : 0}%` }}
                        transition={{ duration: 0.8, delay: 0.3 + idx * 0.1 }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </ScrollReveal>
        )}

        {/* Category Filter */}
        <ScrollReveal>
          <div className="mt-5 flex flex-wrap gap-1.5">
            <button
              onClick={() => setCategoryFilter(null)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-[11px] font-medium transition-all duration-200",
                categoryFilter === null
                  ? "bg-saffron/15 text-saffron shadow-sm shadow-saffron/10"
                  : "border border-horizon/20 bg-horizon/5 text-paper-muted/60 hover:border-horizon/40 hover:text-paper"
              )}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setCategoryFilter(categoryFilter === cat.slug ? null : cat.slug)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-[11px] font-medium transition-all duration-200",
                  categoryFilter === cat.slug
                    ? "bg-saffron/15 text-saffron shadow-sm shadow-saffron/10"
                    : "border border-horizon/20 bg-horizon/5 text-paper-muted/60 hover:border-horizon/40 hover:text-paper"
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Category Animated Bars */}
        {selectedCodes.length >= 2 && !initialLoad && categoryBars.length > 0 && (
          <ScrollReveal>
            <div className="mt-6 glass-card rounded-xl p-5">
              <div className="mb-4 flex items-center gap-2">
                <Activity className="h-4 w-4 text-saffron/60" />
                <h2 className="type-label text-paper-muted">Category Breakdown</h2>
              </div>
              <div className="space-y-3">
                {categoryBars.map((cat, catIdx) => (
                  <div key={cat.slug}>
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-xs text-paper-muted/70">{cat.name}</span>
                    </div>
                    <div className="space-y-1">
                      {selectedCodes.map((code, codeIdx) => {
                        const score = cat[code] as number;
                        const maxScore = 100;
                        const isBest = selectedCodes.every((other) => {
                          if (other === code) return true;
                          return (cat[other] as number) <= score;
                        });
                        return (
                          <div key={code} className="flex items-center gap-2">
                            <span className="w-12 text-right text-[10px] text-paper-muted/40 shrink-0">
                              {getCountryName(code).slice(0, 3)}
                            </span>
                            <div className="relative h-4 flex-1 overflow-hidden rounded-md bg-horizon/10">
                              <motion.div
                                className={cn(
                                  "absolute inset-y-0 left-0 rounded-md",
                                  isBest ? "opacity-100" : "opacity-60"
                                )}
                                style={{ backgroundColor: COLORS[codeIdx] }}
                                initial={{ width: 0 }}
                                animate={{ width: `${(score / maxScore) * 100}%` }}
                                transition={{ duration: 0.7, delay: catIdx * 0.05 + codeIdx * 0.08 }}
                              />
                              <span className="absolute inset-0 flex items-center px-2 text-[10px] font-data font-bold text-paper mix-blend-difference">
                                {score > 0 ? score.toFixed(0) : ""}
                              </span>
                            </div>
                            {isBest && score > 0 && (
                              <Trophy className="h-3 w-3 text-saffron/60 shrink-0" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* AI Summary + Share + Print */}
        {selectedCodes.length >= 2 && !initialLoad && indicators.length > 0 && (
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <AISummary indicators={indicators} codes={selectedCodes} />
            </div>
            <div className="flex flex-col gap-3">
              <div className="glass-card rounded-xl p-4">
                <h3 className="type-label text-paper-muted mb-3">Share Comparison</h3>
                <TwitterShareButton
                  text={`Compare ${selectedCodes.map((c) => getCountryName(c)).join(" vs ")} — India's Global Progress Dashboard`}
                />
                <ComparisonPrintButton codes={selectedCodes} className="mt-2" />
              </div>
            </div>
          </div>
        )}

        {/* Score Analysis */}
        {!initialLoad && selectedCodes.length > 0 && (
          <div className="mt-6">
            {/* Header with description */}
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="type-label text-paper-muted flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-saffron/60" />
                  Score Analysis
                </h2>
                <p className="mt-1 text-xs text-paper-muted/50">
                  Visual breakdown of how {selectedCodes.length === 2 ? `${getCountryName(selectedCodes[0])} and ${getCountryName(selectedCodes[1])}` : selectedCodes.length + " countries"} compare across indicators
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowGlobalAvg(!showGlobalAvg)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-medium transition-all",
                    showGlobalAvg
                      ? "border-emerald/30 bg-emerald/10 text-emerald"
                      : "border-horizon/20 bg-horizon/5 text-paper-muted/50 hover:text-paper"
                  )}
                >
                  <Globe2 className="h-3 w-3" />
                  <span className="hidden sm:inline">Global Avg</span>
                </button>
                <div className="flex rounded-lg border border-horizon/20 bg-horizon/5 p-0.5">
                  {([
                    { key: "bar" as const, icon: BarChart3, label: "Score" },
                    { key: "radar" as const, icon: Target, label: "Radar" },
                    { key: "scatter" as const, icon: Grid3X3, label: "Head-to-Head" },
                  ]).map((v) => (
                    <button
                      key={v.key}
                      onClick={() => setChartView(v.key)}
                      className={cn(
                        "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-medium transition-all",
                        chartView === v.key
                          ? "bg-saffron/15 text-saffron shadow-sm"
                          : "text-paper-muted/50 hover:text-paper"
                      )}
                    >
                      <v.icon className="h-3 w-3" />
                      <span className="hidden sm:inline">{v.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Insight Summary */}
            {insight && selectedCodes.length === 2 && (
              <div className="mb-4 grid grid-cols-3 gap-3">
                <div className="glass-card rounded-xl px-4 py-3 border-l-[3px] border-l-saffron">
                  <p className="text-[10px] uppercase tracking-wider text-saffron/60">{getCountryName(insight.codeA)}</p>
                  <p className="mt-1 font-heading text-lg font-bold text-saffron">{insight.winsA}<span className="text-xs text-paper-muted/40"> / {insight.total}</span></p>
                  <p className="text-[10px] text-paper-muted/40">indicators ahead</p>
                </div>
                <div className="glass-card rounded-xl px-4 py-3 text-center border-l-[3px] border-l-horizon">
                  <p className="text-[10px] uppercase tracking-wider text-paper-muted/40">Draws</p>
                  <p className="mt-1 font-heading text-lg font-bold text-paper-muted">{Math.max(0, insight.total - insight.winsA - insight.winsB)}</p>
                  <p className="text-[10px] text-paper-muted/40">tied scores</p>
                </div>
                <div className="glass-card rounded-xl px-4 py-3 border-l-[3px] border-l-emerald">
                  <p className="text-[10px] uppercase tracking-wider text-emerald/60">{getCountryName(insight.codeB)}</p>
                  <p className="mt-1 font-heading text-lg font-bold text-emerald">{insight.winsB}<span className="text-xs text-paper-muted/40"> / {insight.total}</span></p>
                  <p className="text-[10px] text-paper-muted/40">indicators ahead</p>
                </div>
              </div>
            )}

            {initialLoad ? (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div key={i} className="animate-pulse glass-card rounded-2xl p-6">
                    <div className="h-5 w-48 rounded bg-horizon/40" />
                    <div className="mt-4 h-72 rounded bg-horizon/30" />
                  </div>
                ))}
              </div>
            ) : selectedCodes.length === 0 ? (
              <div className="glass-card rounded-2xl p-16 text-center">
                <Globe2 className="mx-auto mb-4 h-12 w-12 text-horizon/40" />
                <p className="text-sm text-paper-muted">Select at least one country to start comparing.</p>
              </div>
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={chartView}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Bar Chart — Score Comparison */}
                  {chartView === "bar" && (
                    <div className="glass-card rounded-2xl p-6">
                      <div className="mb-4 flex items-center gap-2">
                        <BarChart3 className="h-4 w-4 text-saffron/50" />
                        <div>
                          <p className="text-xs font-medium text-paper">Score Comparison</p>
                          <p className="text-[10px] text-paper-muted/40">Higher score = better performance</p>
                        </div>
                      </div>
                      <ResponsiveContainer width="100%" height={Math.max(320, barData.length * 38 + 50)}>
                        <BarChart
                          data={showGlobalAvg ? barData.map((d, i) => ({ ...d, globalAvg: globalAvgBarData[i]?.globalAvg ?? null })) : barData}
                          layout="vertical"
                          margin={{ left: 5, right: 40 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} horizontal={false} />
                          <XAxis type="number" stroke={chartColors.grid} tick={{ fontSize: 10, fill: chartColors.axisText }} axisLine={false} />
                          <YAxis
                            type="category"
                            dataKey="name"
                            width={170}
                            stroke={chartColors.grid}
                            tick={{ fontSize: 11, fill: chartColors.axisText }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: chartColors.tooltipBg,
                              border: `1px solid ${chartColors.tooltipBorder}`,
                              borderRadius: 8,
                              color: chartColors.tooltipText,
                              fontSize: 12,
                            }}
                            cursor={{ fill: "rgba(255,255,255,0.03)" }}
                          />
                          <Legend wrapperStyle={{ fontSize: 11, color: chartColors.axisText, paddingTop: 8 }} />
                          {selectedCodes.map((code, i) => (
                            <Bar
                              key={code}
                              dataKey={code}
                              name={getCountryName(code)}
                              fill={COLORS[i]}
                              radius={[0, 4, 4, 0]}
                              barSize={selectedCodes.length === 2 ? 14 : 10}
                            >
                              <LabelList
                                dataKey={code}
                                position="right"
                                style={{ fontSize: 10, fill: chartColors.axisText }}
                                formatter={(v: any) => v != null ? Number(v).toFixed(1) : ""}
                              />
                            </Bar>
                          ))}
                          {showGlobalAvg && (
                            <Bar dataKey="globalAvg" name="Global Average" fill="#B0BEC5" radius={[0, 4, 4, 0]} fillOpacity={0.3} barSize={8}>
                              <LabelList
                                dataKey="globalAvg"
                                position="right"
                                style={{ fontSize: 10, fill: chartColors.axisText, opacity: 0.5 }}
                                formatter={(v: any) => v != null ? Number(v).toFixed(1) : ""}
                              />
                            </Bar>
                          )}
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {/* Radar Chart — Category Profile */}
                  {chartView === "radar" && (
                    <div className="glass-card rounded-2xl p-6">
                      <div className="mb-4 flex items-center gap-2">
                        <Target className="h-4 w-4 text-saffron/50" />
                        <div>
                          <p className="text-xs font-medium text-paper">Category Profile</p>
                          <p className="text-[10px] text-paper-muted/40">Average score per category — larger area = stronger performance</p>
                        </div>
                      </div>
                      <ResponsiveContainer width="100%" height={460}>
                        <RadarChart
                          data={showGlobalAvg ? radarData.map((d) => {
                            const avg = globalAvgRadarData.find((a) => a.category === d.category);
                            return { ...d, globalAvg: avg?.globalAvg ?? 0 };
                          }) : radarData}
                        >
                          <PolarGrid stroke={chartColors.grid} />
                          <PolarAngleAxis
                            dataKey="category"
                            stroke={chartColors.axisText}
                            tick={{ fontSize: 11, fill: chartColors.axisText }}
                          />
                          <PolarRadiusAxis
                            stroke={chartColors.grid}
                            tick={{ fontSize: 9, fill: chartColors.axisText }}
                            domain={[0, 100]}
                          />
                          {selectedCodes.map((code, i) => (
                            <Radar
                              key={code}
                              name={getCountryName(code)}
                              dataKey={code}
                              stroke={COLORS[i]}
                              fill={COLORS[i]}
                              fillOpacity={0.12}
                              strokeWidth={2}
                              dot={{ r: 3, fill: COLORS[i] }}
                            />
                          ))}
                          {showGlobalAvg && (
                            <Radar
                              name="Global Average"
                              dataKey="globalAvg"
                              stroke="#B0BEC5"
                              fill="#B0BEC5"
                              fillOpacity={0.06}
                              strokeWidth={1.5}
                              strokeDasharray="5 3"
                              dot={{ r: 2, fill: "#B0BEC5" }}
                            />
                          )}
                          <Legend wrapperStyle={{ fontSize: 11, color: chartColors.axisText }} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: chartColors.tooltipBg,
                              border: `1px solid ${chartColors.tooltipBorder}`,
                              borderRadius: 8,
                              color: chartColors.tooltipText,
                              fontSize: 12,
                            }}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {/* Scatter Chart — Head to Head */}
                  {chartView === "scatter" && selectedCodes.length >= 2 && (
                    <div className="glass-card rounded-2xl p-6">
                      <div className="mb-4 flex items-center gap-2">
                        <Grid3X3 className="h-4 w-4 text-saffron/50" />
                        <div>
                          <p className="text-xs font-medium text-paper">
                            {getCountryName(selectedCodes[0])} vs {getCountryName(selectedCodes[1])} — Head to Head
                          </p>
                          <p className="text-[10px] text-paper-muted/40">
                            Each dot = one indicator. Above the line = {getCountryName(selectedCodes[1])} leads. Below = {getCountryName(selectedCodes[0])} leads.
                          </p>
                        </div>
                      </div>
                      <ResponsiveContainer width="100%" height={460}>
                        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                          <XAxis
                            type="number"
                            dataKey={selectedCodes[0]}
                            name={getCountryName(selectedCodes[0])}
                            stroke={chartColors.grid}
                            tick={{ fontSize: 10, fill: chartColors.axisText }}
                            label={{
                              value: getCountryName(selectedCodes[0]),
                              position: "bottom",
                              offset: 5,
                              style: { fontSize: 11, fill: COLORS[0], fontWeight: 600 },
                            }}
                          />
                          <YAxis
                            type="number"
                            dataKey={selectedCodes[1]}
                            name={getCountryName(selectedCodes[1])}
                            stroke={chartColors.grid}
                            tick={{ fontSize: 10, fill: chartColors.axisText }}
                            label={{
                              value: getCountryName(selectedCodes[1]),
                              angle: -90,
                              position: "insideLeft",
                              offset: 5,
                              style: { fontSize: 11, fill: COLORS[1], fontWeight: 600 },
                            }}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: chartColors.tooltipBg,
                              border: `1px solid ${chartColors.tooltipBorder}`,
                              borderRadius: 8,
                              color: chartColors.tooltipText,
                              fontSize: 12,
                            }}
                            formatter={(value: any, name: any) => [Number(value).toFixed(1), name]}
                            labelFormatter={(_, payload) => {
                              if (payload?.[0]) {
                                const data = payload[0].payload;
                                return data.fullName || data.name || "";
                              }
                              return "";
                            }}
                          />
                          <ReferenceLine
                            segment={[
                              { x: 0, y: 0 },
                              { x: 100, y: 100 },
                            ]}
                            stroke={chartColors.axisText}
                            strokeDasharray="4 4"
                            strokeWidth={1}
                            opacity={0.3}
                          />
                          <Scatter data={scatterData} fillOpacity={0.85}>
                            {comparisonPairs.map((p, i) => (
                              <Cell key={i} fill={categoryColorMap.get(p.category) ?? COLORS[i % COLORS.length]} />
                            ))}
                          </Scatter>
                        </ScatterChart>
                      </ResponsiveContainer>
                      {/* Category legend */}
                      <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                        {Array.from(categoryColorMap.entries()).map(([cat, color]) => (
                          <span key={cat} className="flex items-center gap-1.5 text-[10px] text-paper-muted/60">
                            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ backgroundColor: color }} />
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        )}
      </section>
    </main>
  );
}
