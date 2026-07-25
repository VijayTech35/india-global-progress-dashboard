"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { useChartColors } from "@/lib/hooks/useChartColors";
import { ArrowLeft, TrendingUp } from "lucide-react";
import { CountryFlag } from "@/components/shared/CountryFlag";
import { cn } from "@/lib/utils";

interface IndicatorOption {
  slug: string;
  name: string;
  category: string;
}

interface ScatterPoint {
  iso: string;
  country: string;
  x: number;
  y: number;
  region: string;
}

const regionColors: Record<string, string> = {
  "South Asia": "#E8973B",
  "East Asia": "#2FA88A",
  "Southeast Asia": "#5BB5F0",
  Europe: "#D65A5A",
  Americas: "#9B72F0",
  Africa: "#F0C95B",
  Oceania: "#5BF0D5",
  "Middle East": "#F0895B",
  default: "#8899AA",
};

export default function IndicatorScatterPage() {
  usePageTitle("Indicator Comparison");

  const [indicators, setIndicators] = useState<IndicatorOption[]>([]);
  const [xIndicator, setXIndicator] = useState("");
  const [yIndicator, setYIndicator] = useState("");
  const [data, setData] = useState<ScatterPoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingIndicators, setLoadingIndicators] = useState(true);
  const chartColors = useChartColors();

  useEffect(() => {
    fetch("/api/indicators")
      .then((r) => r.json())
      .then((cats) => {
        const flat = cats.flatMap((cat: any) =>
          (cat.indicators ?? []).map((ind: any) => ({
            slug: ind.slug,
            name: ind.name,
            category: cat.name ?? "Uncategorized",
          }))
        );
        setIndicators(flat);
        setLoadingIndicators(false);
        if (flat.length >= 2) {
          setXIndicator(flat[0].slug);
          setYIndicator(flat[1].slug);
        }
      })
      .catch(() => setLoadingIndicators(false));
  }, []);

  useEffect(() => {
    if (!xIndicator || !yIndicator || xIndicator === yIndicator) return;
    setLoading(true);
    fetch(`/api/indicators/compare-scatter?x=${xIndicator}&y=${yIndicator}`)
      .then((r) => r.json())
      .then((d) => { setData(d.points ?? []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [xIndicator, yIndicator]);

  const regions = [...new Set(data.map((d) => d.region))];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10">
      <div className="mx-auto max-w-6xl px-4 py-8 lg:px-8">
        <Link href="/compare" className="mb-6 inline-flex items-center gap-1.5 text-sm text-paper-muted transition hover:text-saffron">
          <ArrowLeft className="h-4 w-4" /> Back to Compare
        </Link>

        <div className="mb-8">
          <h1 className="heading-bar font-heading text-3xl font-bold text-paper">
            Indicator Scatter Plot
          </h1>
          <p className="mt-3 text-sm text-paper-muted">
            Compare two indicators across all countries to find correlations
          </p>
        </div>

        {/* Selectors */}
        <div className="glass-card mb-6 rounded-xl p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-paper">X-Axis Indicator</label>
              <select
                value={xIndicator}
                onChange={(e) => setXIndicator(e.target.value)}
                className="input-premium !p-3 text-sm"
              >
                {indicators.map((ind) => (
                  <option key={ind.slug} value={ind.slug}>
                    {ind.name} ({ind.category})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-paper">Y-Axis Indicator</label>
              <select
                value={yIndicator}
                onChange={(e) => setYIndicator(e.target.value)}
                className="input-premium !p-3 text-sm"
              >
                {indicators.map((ind) => (
                  <option key={ind.slug} value={ind.slug}>
                    {ind.name} ({ind.category})
                  </option>
                ))}
              </select>
            </div>
          </div>
          {xIndicator === yIndicator && (
            <p className="mt-2 text-xs text-signal-red">Please select two different indicators</p>
          )}
        </div>

        {/* Chart */}
        <div className="glass-card rounded-2xl p-6">
          {loading ? (
            <div className="flex h-96 items-center justify-center">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-saffron border-t-transparent" />
            </div>
          ) : data.length === 0 ? (
            <div className="flex h-96 flex-col items-center justify-center text-paper-muted">
              <TrendingUp className="mb-3 h-10 w-10 opacity-30" />
              <p>Select two different indicators to compare</p>
            </div>
          ) : (
            <div className="h-96">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis
                    type="number"
                    dataKey="x"
                    name={indicators.find((i) => i.slug === xIndicator)?.name ?? "X"}
                    tick={{ fill: chartColors.axisText, fontSize: 10 }}
                    label={{ value: indicators.find((i) => i.slug === xIndicator)?.name ?? "X", position: "bottom", offset: 0, style: { fill: chartColors.axisText, fontSize: 11 } }}
                  />
                  <YAxis
                    type="number"
                    dataKey="y"
                    name={indicators.find((i) => i.slug === yIndicator)?.name ?? "Y"}
                    tick={{ fill: chartColors.axisText, fontSize: 10 }}
                    label={{ value: indicators.find((i) => i.slug === yIndicator)?.name ?? "Y", angle: -90, position: "insideLeft", offset: 10, style: { fill: chartColors.axisText, fontSize: 11 } }}
                  />
                  <Tooltip
                    contentStyle={{ background: chartColors.tooltipBg, border: `1px solid ${chartColors.tooltipBorder}`, borderRadius: 8, fontSize: 12, color: chartColors.tooltipText }}
                    labelStyle={{ color: chartColors.tooltipText }}
                    cursor={{ strokeDasharray: "3 3", stroke: `${chartColors.saffron}40` }}
                    formatter={(_val: any, name: any) => [name]}
                    labelFormatter={(_label: any, payload: any) => {
                      const p = payload?.[0]?.payload;
                      return p ? `${p.country} (${p.iso})` : "";
                    }}
                    content={({ payload }) => {
                      if (!payload?.length) return null;
                      const p = payload[0].payload;
                      return (
                        <div className="rounded-lg border border-horizon bg-panel p-3 text-xs shadow-xl">
                          <div className="mb-1.5 flex items-center gap-2">
                            <CountryFlag code={p.iso} size="sm" />
                            <span className="font-semibold text-paper">{p.country}</span>
                            <span className="text-paper-muted/50">({p.iso})</span>
                          </div>
                          <div className="space-y-0.5">
                            <div className="text-paper-muted">X: <span className="font-data text-paper">{p.x}</span></div>
                            <div className="text-paper-muted">Y: <span className="font-data text-paper">{p.y}</span></div>
                            <div className="text-paper-muted">Region: <span className="text-paper">{p.region}</span></div>
                          </div>
                        </div>
                      );
                    }}
                  />
                  {regions.map((region) => (
                    <Scatter
                      key={region}
                      name={region}
                      data={data.filter((d) => d.region === region)}
                      fill={regionColors[region] ?? regionColors.default}
                      fillOpacity={0.8}
                      strokeWidth={0}
                    />
                  ))}
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Legend */}
          {regions.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-paper-muted/70">
              {regions.map((r) => (
                <div key={r} className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: regionColors[r] ?? regionColors.default }} />
                  {r}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
