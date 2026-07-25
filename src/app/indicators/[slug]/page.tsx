"use client";

import { useState, useEffect, use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { useChartColors } from "@/lib/hooks/useChartColors";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { InsightPanel } from "@/components/ai/InsightPanel";
import { SourceBadge } from "@/components/shared/SourceBadge";
import { ConfidenceIndicator } from "@/components/shared/ConfidenceIndicator";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { CountryFlag } from "@/components/shared/CountryFlag";
import { WatchlistButton } from "@/components/shared/WatchlistButton";
import { ShareEmbed } from "@/components/shared/ShareEmbed";
import { PdfExportButton } from "@/components/shared/PdfExportButton";
import { CsvExportButton } from "@/components/shared/CsvExportButton";
import { SocialShare } from "@/components/shared/SocialShare";
import { YearSelector } from "@/components/shared/YearSelector";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ScoreBar } from "@/components/shared/ScoreBar";
import { EmbedBuilder } from "@/components/shared/EmbedBuilder";
import { AnnotationLayer } from "@/components/shared/AnnotationLayer";
import { exportIndicatorPdf } from "@/lib/pdf";
import { exportIndicatorCsv } from "@/lib/csv";
import { ArrowLeft, BarChart3, ExternalLink } from "lucide-react";

interface IndicatorDetail {
  slug: string;
  name: string;
  description: string;
  methodology: string;
  sourceOrg: string;
  sourceUrl: string;
  unit: string;
  category: string;
  higherIsBetter: boolean;
  confidence: string;
  india: {
    rank: number | null;
    score: number | null;
  };
  rankings: Array<{
    code: string;
    name: string;
    rank: number | null;
    score: number | null;
    confidence: string;
  }>;
  years: number[];
  selectedYear: number;
  historical: Array<{
    year: number;
    score: number | null;
  }>;
}

export default function IndicatorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = use(params);
  const [data, setData] = useState<IndicatorDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [similarIndicators, setSimilarIndicators] = useState<Array<{ slug: string; name: string; rank: number | null; score: number | null; category: string }>>([]);
  const chartColors = useChartColors();

  usePageTitle(data?.name);

  useEffect(() => {
    setLoading(true);
    const yearQuery = selectedYear ? `?year=${selectedYear}` : "";
    fetch(`/api/indicators/${resolvedParams.slug}${yearQuery}`)
      .then((r) => r.json())
      .then((d: IndicatorDetail) => {
        setData(d);
        if (!selectedYear && d.selectedYear) setSelectedYear(d.selectedYear);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [resolvedParams.slug, selectedYear]);

  useEffect(() => {
    if (!data?.category) return;
    fetch("/api/indicators")
      .then((r) => r.json())
      .then((cats) => {
        const cat = cats.find((c: any) => c.name === data.category);
        if (cat) {
          const sim = cat.indicators
            .filter((ind: any) => ind.slug !== data.slug)
            .slice(0, 3)
            .map((ind: any) => ({
              slug: ind.slug,
              name: ind.name,
              rank: ind.values?.[0]?.rank ?? null,
              score: ind.values?.[0]?.score ?? null,
              category: cat.name,
            }));
          setSimilarIndicators(sim);
        }
      })
      .catch(() => {});
  }, [data?.category, data?.slug]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-saffron border-t-transparent" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center text-paper">
        <p className="text-lg">Indicator not found</p>
        <Link
          href="/dashboard"
          className="mt-4 text-sm text-saffron hover:underline"
        >
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const chartData = data.historical.map((h) => ({
    year: String(h.year),
    score: h.score,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative z-10"
    >
      <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <Breadcrumb
          items={[
            { label: "Dashboard", href: "/dashboard" },
            { label: data.category, href: `/dashboard?category=${data.category.toLowerCase()}` },
            { label: data.name },
          ]}
        />

        <div className="mb-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <h1 className="type-section text-paper">{data.name}</h1>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-paper-muted">
                {data.description}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <WatchlistButton slug={data.slug} />
              {data.years.length > 1 && (
                <YearSelector
                  years={data.years}
                  selected={selectedYear ?? data.selectedYear}
                  onChange={setSelectedYear}
                />
              )}
              <SocialShare
                url={typeof window !== "undefined" ? window.location.href : ""}
                title={data.name}
              />
              <ShareEmbed
                url={typeof window !== "undefined" ? window.location.href : ""}
                title={data.name}
              />
              <EmbedBuilder
                url={typeof window !== "undefined" ? window.location.href : ""}
                title={data.name}
              />
              <CsvExportButton
                onClick={() =>
                  exportIndicatorCsv({
                    name: data.name,
                    category: data.category,
                    unit: data.unit,
                    sourceOrg: data.sourceOrg,
                    higherIsBetter: data.higherIsBetter,
                    india: data.india,
                    rankings: data.rankings.map((r) => ({
                      iso: r.code,
                      country: r.name,
                      rank: r.rank ?? 0,
                      score: r.score ?? 0,
                    })),
                  })
                }
                size="sm"
              />
              <PdfExportButton
                onClick={() =>
                  exportIndicatorPdf({
                    name: data.name,
                    slug: data.slug,
                    category: data.category,
                    unit: data.unit,
                    sourceOrg: data.sourceOrg,
                    higherIsBetter: data.higherIsBetter,
                    india: data.india,
                    rankings: data.rankings.map((r) => ({
                      iso: r.code,
                      country: r.name,
                      rank: r.rank ?? 0,
                      score: r.score ?? 0,
                    })),
                  })
                }
                size="sm"
              />
            </div>
          </div>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-card relative overflow-hidden rounded-xl border-l-[3px] border-l-saffron p-5">
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-saffron/40 to-transparent" />
            <p className="type-label text-saffron/70">India&apos;s Rank</p>
            <p className="mt-2 type-number-xl text-saffron">
              {data.india.rank != null ? (
                <AnimatedNumber value={data.india.rank} prefix="#" duration={800} className="type-number-xl text-saffron" />
              ) : (
                "N/A"
              )}
            </p>
            {data.india.rank != null && (
              <ScoreBar value={Math.max(5, 100 - Math.min(data.india.rank, 100))} label="Global position" className="mt-3" />
            )}
          </div>
          <div className="glass-card relative overflow-hidden rounded-xl border-l-[3px] border-l-emerald p-5">
            <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-emerald/40 to-transparent" />
            <p className="type-label text-emerald/70">India&apos;s Score</p>
            <p className="mt-2 type-number-xl text-emerald">
              {data.india.score != null ? (
                <AnimatedNumber value={data.india.score} decimals={1} duration={1000} className="type-number-xl text-emerald" />
              ) : (
                "N/A"
              )}
            </p>
          </div>
          <div className="glass-card rounded-xl p-5">
            <p className="text-xs uppercase tracking-wider text-paper-muted">
              Source
            </p>
            <p className="mt-1 text-sm font-medium text-paper">
              {data.sourceOrg}
            </p>
            {data.sourceUrl && (
              <SourceBadge organization={data.sourceOrg} url={data.sourceUrl} className="mt-2" />
            )}
          </div>
          <div className="glass-card rounded-xl p-5">
            <p className="text-xs uppercase tracking-wider text-paper-muted">
              Confidence
            </p>
            <div className="mt-2">
              <ConfidenceIndicator level={data.confidence as "high" | "medium" | "low"} />
            </div>
          </div>
        </div>

        {data.sourceOrg && (
          <InsightPanel
            indicatorName={data.name}
            rank={data.india.rank}
            score={data.india.score}
            unit={data.unit}
            sourceOrg={data.sourceOrg}
            category={data.category}
          />
        )}

        {chartData.length > 0 && (
          <div className="mt-6 mb-8 glass-card rounded-xl p-6">
            <h2 className="mb-4 type-section text-paper">
              Historical Trend
            </h2>
            <AnnotationLayer
              annotations={
                data.historical
                  .filter((h) => h.year % 10 === 0 && h.score !== null)
                  .map((h) => ({ year: h.year, text: `${h.year}: Score ${h.score?.toFixed(1)}` }))
                  .slice(0, 5)
              }
            >
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                  <XAxis
                    dataKey="year"
                    stroke={chartColors.grid}
                    tick={{ fill: chartColors.axisText, fontSize: 12 }}
                  />
                  <YAxis
                    stroke={chartColors.grid}
                    tick={{ fill: chartColors.axisText, fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: chartColors.tooltipBg,
                      border: `1px solid ${chartColors.tooltipBorder}`,
                      borderRadius: 8,
                      color: chartColors.tooltipText,
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    stroke="#E8973B"
                    strokeWidth={2}
                    dot={{ fill: "#E8973B", r: 5 }}
                    activeDot={{ r: 7, fill: "#E8973B" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            </AnnotationLayer>
          </div>
        )}

        <div className="glass-card rounded-xl p-6">
          <h2 className="mb-4 type-section text-paper">
            Country Rankings
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-horizon/40">
                  <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-wider text-paper-muted/70">
                    Rank
                  </th>
                  <th className="pb-3 pr-4 text-xs font-medium uppercase tracking-wider text-paper-muted/70">
                    Country
                  </th>
                  <th className="pb-3 text-right text-xs font-medium uppercase tracking-wider text-paper-muted/70">
                    Score
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.rankings.map((row) => (
                  <tr
                    key={row.code}
                    className={cn(
                      "table-row-glow border-b border-horizon/10 transition",
                      row.code === "IN" ? "bg-saffron/5" : ""
                    )}
                  >
                    <td
                      className={cn(
                        "py-2.5 pr-4 font-mono text-xs",
                        row.code === "IN"
                          ? "font-bold text-saffron"
                          : "text-paper-muted"
                      )}
                    >
                      {row.rank ?? "\u2014"}
                    </td>
                    <td
                      className={cn(
                        "py-2.5 pr-4",
                        row.code === "IN"
                          ? "font-semibold text-saffron"
                          : "text-paper"
                      )}
                    >
                      <span className="inline-flex items-center gap-2">
                        <CountryFlag code={row.code} size="sm" />
                        {row.name}
                        {row.code === "IN" && (
                          <span className="text-xs text-saffron/60">
                            (India)
                          </span>
                        )}
                      </span>
                    </td>
                    <td
                      className={cn(
                        "py-2.5 text-right font-mono",
                        row.code === "IN"
                          ? "font-semibold text-saffron"
                          : "text-paper-muted"
                      )}
                    >
                      {row.score != null ? row.score.toFixed(1) : "\u2014"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {data.methodology && (
          <div className="mt-8 glass-card rounded-xl p-6">
            <h2 className="mb-3 type-section text-paper">
              Methodology
            </h2>
            <p className="text-sm leading-relaxed text-paper-muted">
              {data.methodology}
            </p>
          </div>
        )}

        {/* Compare with India */}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/compare?countries=IN`}
            className="btn-secondary"
          >
            <BarChart3 className="h-4 w-4" />
            Compare with India
          </Link>
          {data.sourceUrl && (
            <a
              href={data.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <ExternalLink className="h-4 w-4" />
              View Source
            </a>
          )}
        </div>

        {/* Similar Indicators */}
        {similarIndicators.length > 0 && (
          <div className="mt-8 glass-card rounded-xl p-6">
            <h2 className="mb-4 type-section text-paper">Similar Indicators</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {similarIndicators.map((sim) => (
                <Link
                  key={sim.slug}
                  href={`/indicators/${sim.slug}`}
                  className="glass-card-hover rounded-lg p-4 transition-all"
                >
                  <p className="text-sm font-medium text-paper truncate">{sim.name}</p>
                  <div className="mt-2 flex items-center gap-3">
                    {sim.rank != null && (
                      <span className="type-number text-xs text-saffron font-bold">#{sim.rank}</span>
                    )}
                    {sim.score != null && (
                      <span className="text-xs text-paper-muted">{sim.score}</span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
