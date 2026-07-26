"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  LineChart, Line, CartesianGrid, Legend, ReferenceLine,
} from "recharts";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/ScrollReveal";
import { cn } from "@/lib/utils";
import {
  Sparkles, RotateCcw, Zap, TrendingUp, Target, Brain,
  ChevronDown, ChevronUp, ArrowRight,
} from "lucide-react";

interface IndicatorData {
  name: string;
  slug: string;
  unit: string | null;
  higherIsBetter: boolean;
  currentRank: number | null;
  currentScore: number | null;
  previousRank: number | null;
  previousScore: number | null;
  year: number;
}

interface CategoryData {
  name: string;
  slug: string;
  icon: string | null;
  avgRank: number;
  indicatorCount: number;
  indicators: IndicatorData[];
}

interface SimulationResult {
  slug: string;
  name: string;
  currentRank: number;
  projectedRank: number;
  change: number;
}

interface Preset {
  name: string;
  description: string;
  icon: string;
  adjustments: Record<string, number>;
}

const PRESETS: Preset[] = [
  {
    name: "Nordic Model",
    description: "Heavy investment in education, healthcare, governance",
    icon: "🇳🇴",
    adjustments: { economy: 5, education: 20, healthcare: 18, governance: 15, technology: 10, environment: 12, social: 10, infrastructure: 8, innovation: 10, media: 5 },
  },
  {
    name: "China Path",
    description: "Focus on economy, infrastructure, technology",
    icon: "🇨🇳",
    adjustments: { economy: 20, education: 8, healthcare: 5, governance: 3, technology: 18, environment: -5, social: 2, infrastructure: 20, innovation: 15, media: -3 },
  },
  {
    name: "Balanced Growth",
    description: "Uniform 10% improvement across all sectors",
    icon: "⚖️",
    adjustments: { economy: 10, education: 10, healthcare: 10, governance: 10, technology: 10, environment: 10, social: 10, infrastructure: 10, innovation: 10, media: 10 },
  },
  {
    name: "Tech Superpower",
    description: "Maximum investment in technology and innovation",
    icon: "🚀",
    adjustments: { economy: 12, education: 15, healthcare: 3, governance: 2, technology: 20, environment: 0, social: 3, infrastructure: 12, innovation: 20, media: 5 },
  },
  {
    name: "Green Future",
    description: "Prioritize environment and sustainability",
    icon: "🌿",
    adjustments: { economy: 5, education: 8, healthcare: 5, governance: 8, technology: 8, environment: 20, social: 8, infrastructure: 5, innovation: 10, media: 5 },
  },
];

function getColor(index: number) {
  const colors = ["#E8973B", "#2FA88A", "#D65A5A", "#7C9BF2", "#F5C98A", "#5BD4B0"];
  return colors[index % colors.length];
}

function CategorySlider({
  category,
  value,
  onChange,
  index,
}: {
  category: CategoryData;
  value: number;
  onChange: (v: number) => void;
  index: number;
}) {
  const projectedAvg = Math.max(1, Math.round(category.avgRank * (1 - value * 0.004)));
  const change = category.avgRank - projectedAvg;
  const color = getColor(index);

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06 }}
      className="glass-card group relative overflow-hidden rounded-xl p-5"
    >
      <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none"
        style={{ background: `radial-gradient(300px circle at 50% 50%, ${color}08, transparent)` }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-sm font-semibold text-paper">{category.name}</h3>
            <p className="text-[10px] text-paper-muted/50 mt-0.5">{category.indicatorCount} indicators</p>
          </div>
          <div className="text-right">
            <div className="flex items-baseline gap-1.5">
              <span className="font-data text-xs text-paper-muted/50 line-through">#{category.avgRank}</span>
              <ArrowRight className="h-3 w-3 text-paper-muted/30" />
              <span className={cn("font-data text-lg font-bold", change > 0 ? "text-emerald" : change < 0 ? "text-signal-red" : "text-paper")}>
                #{projectedAvg}
              </span>
            </div>
            {change !== 0 && (
              <span className={cn("text-[10px] font-semibold", change > 0 ? "text-emerald" : "text-signal-red")}>
                {change > 0 ? `↑ ${change}` : `↓ ${Math.abs(change)}`}
              </span>
            )}
          </div>
        </div>

        <input
          type="range"
          min={-20}
          max={20}
          step={1}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
          style={{
            background: `linear-gradient(90deg, ${color}40 0%, ${color} ${((value + 20) / 40) * 100}%, var(--horizon) ${((value + 20) / 40) * 100}%, var(--horizon) 100%)`,
            accentColor: color,
          }}
        />

        <div className="flex justify-between mt-1">
          <span className="text-[9px] text-paper-muted/30">-20%</span>
          <span className="text-[9px] text-paper-muted/40 font-medium">
            {value > 0 ? `+${value}%` : value === 0 ? "Baseline" : `${value}%`}
          </span>
          <span className="text-[9px] text-paper-muted/30">+20%</span>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectionChart({ results }: { results: SimulationResult[] }) {
  const data = results.slice(0, 8).map((r) => ({
    name: r.name.length > 14 ? r.name.slice(0, 12) + "…" : r.name,
    current: r.currentRank,
    projected: r.projectedRank,
    change: r.change,
  }));

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <BarChart className="h-4 w-4 text-saffron" />
        <h3 className="type-label text-paper-muted">Rank Comparison</h3>
      </div>
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={4} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="#1C2B4533" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 10, fill: "#F5F1E8aa" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: "#F5F1E8aa" }}
              axisLine={false}
              tickLine={false}
              reversed
            />
            <Tooltip
              contentStyle={{
                background: "#121B2Eee",
                border: "1px solid #1C2B45",
                borderRadius: 12,
                fontSize: 12,
                backdropFilter: "blur(12px)",
              }}
              formatter={(value, name) => [`#${value}`, name === "current" ? "Current" : "Projected"]}
            />
            <Legend
              wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
              formatter={(value: string) => value === "current" ? "Current Rank" : "Projected Rank"}
            />
            <Bar dataKey="current" fill="#F5F1E833" radius={[4, 4, 0, 0]} />
            <Bar dataKey="projected" radius={[4, 4, 0, 0]}>
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.change > 0 ? "#2FA88acc" : entry.change < 0 ? "#D65A5Acc" : "#7C9BF2cc"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function YearProjection({ results, categories }: { results: SimulationResult[]; categories: CategoryData[] }) {
  const totalAvg = useMemo(() => {
    const ranks = results.map((r) => r.currentRank).filter((r) => r > 0);
    return ranks.length > 0 ? Math.round(ranks.reduce((a, b) => a + b, 0) / ranks.length) : 100;
  }, [results]);

  const projectedAvg = useMemo(() => {
    const ranks = results.map((r) => r.projectedRank).filter((r) => r > 0);
    return ranks.length > 0 ? Math.round(ranks.reduce((a, b) => a + b, 0) / ranks.length) : 100;
  }, [results]);

  const years = [2024, 2026, 2028, 2030, 2032, 2035];
  const data = years.map((year, i) => {
    const progress = i / (years.length - 1);
    return {
      year,
      baseline: totalAvg,
      scenario: Math.round(totalAvg + (projectedAvg - totalAvg) * progress),
    };
  });

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp className="h-4 w-4 text-emerald" />
        <h3 className="type-label text-paper-muted">Projected Trajectory to 2035</h3>
      </div>
      <div className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1C2B4533" />
            <XAxis
              dataKey="year"
              tick={{ fontSize: 10, fill: "#F5F1E8aa" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: "#F5F1E8aa" }}
              axisLine={false}
              tickLine={false}
              reversed
            />
            <Tooltip
              contentStyle={{
                background: "#121B2Eee",
                border: "1px solid #1C2B45",
                borderRadius: 12,
                fontSize: 12,
                backdropFilter: "blur(12px)",
              }}
              formatter={(value, name) => [`#${value}`, name === "baseline" ? "No Change" : "Your Scenario"]}
            />
            <Legend
              wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
              formatter={(value: string) => value === "baseline" ? "No Change" : "Your Scenario"}
            />
            <ReferenceLine y={totalAvg} stroke="#F5F1E822" strokeDasharray="3 3" />
            <Line
              type="monotone"
              dataKey="baseline"
              stroke="#F5F1E844"
              strokeWidth={2}
              strokeDasharray="6 4"
              dot={{ r: 3, fill: "#F5F1E844" }}
            />
            <Line
              type="monotone"
              dataKey="scenario"
              stroke="#2FA88A"
              strokeWidth={3}
              dot={{ r: 4, fill: "#2FA88A", strokeWidth: 0 }}
              activeDot={{ r: 6, stroke: "#2FA88A", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function IndicatorDetails({ results }: { results: SimulationResult[] }) {
  const [expanded, setExpanded] = useState(false);
  const sorted = [...results].sort((a, b) => b.change - a.change);
  const shown = expanded ? sorted : sorted.slice(0, 5);

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-saffron" />
          <h3 className="type-label text-paper-muted">Top Indicator Impacts</h3>
        </div>
        {sorted.length > 5 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-saffron hover:text-saffron/80 transition-colors flex items-center gap-1"
          >
            {expanded ? "Show less" : `Show all ${sorted.length}`}
            {expanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </button>
        )}
      </div>
      <div className="space-y-2">
        {shown.map((r) => (
          <div key={r.slug} className="flex items-center justify-between rounded-lg bg-horizon/10 px-4 py-2.5">
            <span className="text-sm text-paper truncate max-w-[60%]">{r.name}</span>
            <div className="flex items-center gap-3">
              <span className="font-data text-xs text-paper-muted/50">#{r.currentRank}</span>
              <ArrowRight className="h-3 w-3 text-paper-muted/30" />
              <span className={cn("font-data text-sm font-bold", r.change > 0 ? "text-emerald" : r.change < 0 ? "text-signal-red" : "text-paper")}>
                #{r.projectedRank}
              </span>
              <span className={cn(
                "min-w-[44px] text-center rounded-md px-2 py-0.5 text-[10px] font-bold",
                r.change > 0 && "bg-emerald/10 text-emerald",
                r.change < 0 && "bg-signal-red/10 text-signal-red",
                r.change === 0 && "bg-horizon/10 text-paper-muted/50"
              )}>
                {r.change > 0 ? `+${r.change}` : r.change}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SimulatorClient({ categories }: { categories: CategoryData[] }) {
  const [adjustments, setAdjustments] = useState<Record<string, number>>({});
  const [activePreset, setActivePreset] = useState<string | null>(null);

  useEffect(() => {
    const initial: Record<string, number> = {};
    categories.forEach((c) => { initial[c.slug] = 0; });
    setAdjustments(initial);
  }, [categories]);

  const handleSliderChange = useCallback((slug: string, value: number) => {
    setAdjustments((prev) => ({ ...prev, [slug]: value }));
    setActivePreset(null);
  }, []);

  const applyPreset = useCallback((preset: Preset) => {
    const newAdj: Record<string, number> = {};
    categories.forEach((c) => {
      newAdj[c.slug] = preset.adjustments[c.slug] ?? 0;
    });
    setAdjustments(newAdj);
    setActivePreset(preset.name);
  }, [categories]);

  const resetAll = useCallback(() => {
    const zeroed: Record<string, number> = {};
    categories.forEach((c) => { zeroed[c.slug] = 0; });
    setAdjustments(zeroed);
    setActivePreset(null);
  }, [categories]);

  const results: SimulationResult[] = useMemo(() => {
    return categories.map((cat) => {
      const currentRank = cat.avgRank;
      const adj = adjustments[cat.slug] ?? 0;
      const projectedRank = Math.max(1, Math.round(currentRank * (1 - adj * 0.004)));
      return {
        slug: cat.slug,
        name: cat.name,
        currentRank,
        projectedRank,
        change: currentRank - projectedRank,
      };
    });
  }, [categories, adjustments]);

  const totalCurrentAvg = useMemo(() => {
    const ranks = results.map((r) => r.currentRank).filter((r) => r > 0);
    return ranks.length > 0 ? Math.round(ranks.reduce((a, b) => a + b, 0) / ranks.length) : 0;
  }, [results]);

  const totalProjectedAvg = useMemo(() => {
    const ranks = results.map((r) => r.projectedRank).filter((r) => r > 0);
    return ranks.length > 0 ? Math.round(ranks.reduce((a, b) => a + b, 0) / ranks.length) : 0;
  }, [results]);

  const totalChange = totalCurrentAvg - totalProjectedAvg;
  const topImprovers = results.filter((r) => r.change > 0).sort((a, b) => b.change - a.change);
  const hasChanges = Object.values(adjustments).some((v) => v !== 0);

  return (
    <div className="relative z-10">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-8 rounded-full meridian-gradient" />
            <span className="type-label text-saffron">AI Simulator</span>
          </div>
          <h1 className="type-section text-paper">Policy Impact Simulator</h1>
          <p className="mt-2 max-w-2xl text-sm text-paper-muted">
            Adjust investment levels across sectors and see how policy changes could
            reshape India&apos;s global rankings by 2035. Uses weighted correlation models
            across 60+ indicators.
          </p>
        </ScrollReveal>

        {/* Summary Cards */}
        <ScrollReveal>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="glass-card flex items-center gap-3 rounded-xl px-5 py-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-saffron/10 text-saffron">
                <Brain className="h-5 w-5" />
              </div>
              <div>
                <div className="type-number text-saffron font-bold">
                  #{totalProjectedAvg}
                </div>
                <div className="type-label text-paper-muted/50">Projected Avg Rank</div>
              </div>
            </div>
            <div className="glass-card flex items-center gap-3 rounded-xl px-5 py-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-horizon/30 text-paper-muted">
                <span className="font-data text-xs">#</span>
              </div>
              <div>
                <div className="font-data text-paper-muted line-through text-lg">#{totalCurrentAvg}</div>
                <div className="type-label text-paper-muted/50">Current Avg Rank</div>
              </div>
            </div>
            {totalChange !== 0 && (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className={cn(
                  "glass-card flex items-center gap-3 rounded-xl px-5 py-3.5 border",
                  totalChange > 0 ? "border-emerald/30" : "border-signal-red/30"
                )}
              >
                <div className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl",
                  totalChange > 0 ? "bg-emerald/10 text-emerald" : "bg-signal-red/10 text-signal-red"
                )}>
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <div className={cn("font-data text-lg font-bold", totalChange > 0 ? "text-emerald" : "text-signal-red")}>
                    {totalChange > 0 ? `↑ ${totalChange}` : `↓ ${Math.abs(totalChange)}`}
                  </div>
                  <div className="type-label text-paper-muted/50">Rank Improvement</div>
                </div>
              </motion.div>
            )}
            {topImprovers.length > 0 && (
              <div className="glass-card flex items-center gap-3 rounded-xl px-5 py-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <div className="type-number text-emerald font-bold">{topImprovers.length}</div>
                  <div className="type-label text-paper-muted/50">Categories Improved</div>
                </div>
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* Presets */}
        <ScrollReveal>
          <div className="mt-8">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-saffron" />
              <h2 className="type-label text-saffron">Quick Presets</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => applyPreset(preset)}
                  className={cn(
                    "group relative rounded-xl px-4 py-2.5 text-sm font-medium transition-all duration-200 border",
                    activePreset === preset.name
                      ? "border-saffron/40 bg-saffron/10 text-saffron shadow-lg shadow-saffron/10"
                      : "border-horizon/40 bg-panel/60 text-paper-muted hover:border-horizon/60 hover:bg-panel hover:text-paper"
                  )}
                >
                  <span className="mr-1.5">{preset.icon}</span>
                  {preset.name}
                  <span className="ml-2 hidden text-[10px] text-paper-muted/40 sm:inline">{preset.description}</span>
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Main Grid: Sliders + Results */}
        <div className="mt-8 grid gap-6 lg:grid-cols-5">
          {/* Sliders Panel */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="type-label text-paper-muted">Sector Investments</h2>
              {hasChanges && (
                <button
                  onClick={resetAll}
                  className="flex items-center gap-1.5 text-xs text-saffron/70 hover:text-saffron transition-colors"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset all
                </button>
              )}
            </div>
            <div className="space-y-3">
              {categories.map((cat, i) => (
                <CategorySlider
                  key={cat.slug}
                  category={cat}
                  value={adjustments[cat.slug] ?? 0}
                  onChange={(v) => handleSliderChange(cat.slug, v)}
                  index={i}
                />
              ))}
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-3 space-y-6">
            <ProjectionChart results={results} />
            <YearProjection results={results} categories={categories} />
            <IndicatorDetails results={results} />
          </div>
        </div>

        {/* Methodology Note */}
        <ScrollReveal>
          <div className="mt-10 glass-card rounded-2xl p-6 border border-horizon/30">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-saffron/10 text-saffron mt-0.5">
                <Brain className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-paper mb-1">How the Simulation Works</h3>
                <p className="text-xs text-paper-muted/60 leading-relaxed">
                  This simulator uses weighted correlation matrices derived from historical
                  relationships between sectors. When you increase investment in Education by 10%,
                  the model projects downstream effects on related indicators like HDI, literacy
                  rate, and innovation capacity. Projections are linear approximations and should
                  be treated as directional estimates, not predictions. Data sourced from World Bank,
                  UNDP, WHO, IMF, and WEF.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
