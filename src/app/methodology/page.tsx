"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ArrowLeft, BookOpen, ExternalLink, Info, Search, Filter } from "lucide-react";
import { cn } from "@/lib/utils";

interface Methodology {
  slug: string;
  name: string;
  description: string;
  category: string;
  sourceOrg: string;
  unit: string;
  higherIsBetter: boolean;
}

const methodologyDetails: Record<string, { methodology: string; limitations: string; url: string }> = {
  default: {
    methodology: "This indicator is compiled from official data sources and standardized for cross-country comparison. Rankings are determined by normalizing raw scores across all available countries.",
    limitations: "Data may not be available for all countries in the same year. Methodology differences between source countries may affect comparability. Rankings are sensitive to the number of countries included.",
    url: "",
  },
};

export default function MethodologyPage() {
  usePageTitle("Methodology");

  const [indicators, setIndicators] = useState<Methodology[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/indicators")
      .then((r) => r.json())
      .then((data) => {
        const flat = data.flatMap((cat: any) =>
          (cat.indicators ?? []).map((ind: any) => ({
            slug: ind.slug,
            name: ind.name,
            description: ind.description ?? "",
            category: cat.name ?? "Uncategorized",
            sourceOrg: ind.sourceOrg ?? "",
            unit: ind.unit ?? "",
            higherIsBetter: ind.higherIsBetter ?? true,
          }))
        );
        setIndicators(flat);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const set = new Set(indicators.map((i) => i.category));
    return Array.from(set);
  }, [indicators]);

  const filteredIndicators = useMemo(() => {
    let result = indicators;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((i) => i.name.toLowerCase().includes(q) || i.sourceOrg.toLowerCase().includes(q));
    }
    if (activeCategory) {
      result = result.filter((i) => i.category === activeCategory);
    }
    return result;
  }, [indicators, searchQuery, activeCategory]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10">
      <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <Link href="/dashboard" className="mb-6 inline-flex items-center gap-1.5 text-sm text-paper-muted transition hover:text-saffron">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>

        <div className="mb-8">
          <ScrollReveal>
            <Breadcrumb items={[{ label: "Methodology" }]} />
            <h1 className="type-section text-paper">Methodology</h1>
            <p className="mt-3 text-sm text-paper-muted">
              Understanding how indicators are measured, sourced, and compared
            </p>
          </ScrollReveal>

          {/* Interactive indicator picker */}
          <ScrollReveal>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-saffron/50" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search indicators..."
                  className="input-premium !py-2.5 !pl-9 !pr-4 !text-sm"
                  aria-label="Search indicators"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setActiveCategory(null)}
                  className={cn(
                    "rounded-xl px-3 py-1.5 text-xs font-medium transition-all",
                    activeCategory === null
                      ? "bg-saffron/15 text-saffron"
                      : "border border-horizon/30 bg-panel/50 text-paper-muted hover:text-paper"
                  )}
                >
                  All ({indicators.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                    className={cn(
                      "rounded-xl px-3 py-1.5 text-xs font-medium transition-all",
                      activeCategory === cat
                        ? "bg-saffron/15 text-saffron"
                        : "border border-horizon/30 bg-panel/50 text-paper-muted hover:text-paper"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* General methodology */}
        <div className="glass-card mb-8 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-saffron/15 text-saffron">
              <Info className="h-5 w-5" />
            </div>
            <div>
              <h2 className="mb-2 font-heading text-lg font-bold text-paper">How Rankings Work</h2>
              <div className="space-y-2 text-sm text-paper-muted">
                <p>
                  Bharat Meridian aggregates data from <strong className="text-paper">World Bank</strong>,{" "}
                  <strong className="text-paper">UNDP</strong>, <strong className="text-paper">WHO</strong>,{" "}
                  <strong className="text-paper">IMF</strong>, and other authoritative sources.
                </p>
                <p>
                  Countries are ranked based on the latest available score for each indicator. A rank of #1 means
                  the highest (or lowest, depending on the indicator) performance globally.
                </p>
                <p>
                  <strong className="text-paper">Higher is Better</strong> indicators: countries with higher scores
                  rank higher. <strong className="text-paper">Lower is Better</strong> indicators (e.g., inflation,
                  mortality): countries with lower scores rank higher.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Indicator list */}
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass-card animate-pulse rounded-xl p-5">
                <div className="h-4 w-48 rounded bg-horizon/40" />
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredIndicators.map((ind) => {
              const details = methodologyDetails[ind.slug] ?? methodologyDetails.default;
              const isExpanded = expandedSlug === ind.slug;

              return (
                <motion.div
                  key={ind.slug}
                  layout
                  className="glass-card overflow-hidden rounded-xl"
                >
                  <button
                    onClick={() => setExpandedSlug(isExpanded ? null : ind.slug)}
                    className="flex w-full items-center justify-between p-4 text-left transition hover:bg-horizon/10"
                  >
                    <div>
                      <h3 className="text-sm font-medium text-paper">{ind.name}</h3>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="rounded-md bg-horizon/40 px-2 py-0.5 text-[10px] text-paper-muted/70">{ind.category}</span>
                        <span className="text-[10px] text-paper-muted/40">Source: {ind.sourceOrg}</span>
                      </div>
                    </div>
                    <BookOpen className={cn("h-4 w-4 shrink-0 text-paper-muted/40 transition-transform", isExpanded && "rotate-90")} />
                  </button>

                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-horizon/30 px-5 py-4"
                    >
                      {ind.description && (
                        <p className="mb-3 text-sm text-paper-muted">{ind.description}</p>
                      )}
                      <div className="mb-2 text-xs font-semibold text-paper">Data Collection Methodology</div>
                      <p className="mb-3 text-xs text-paper-muted/70">{details.methodology}</p>
                      <div className="mb-2 text-xs font-semibold text-paper">Limitations & Caveats</div>
                      <p className="mb-3 text-xs text-paper-muted/70">{details.limitations}</p>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="text-paper-muted">Unit: <span className="font-data text-paper">{ind.unit || "Index"}</span></span>
                        <span className="text-paper-muted">Direction: <span className="text-paper">{ind.higherIsBetter ? "Higher is Better" : "Lower is Better"}</span></span>
                      </div>
                      <Link
                        href={`/indicators/${ind.slug}`}
                        className="mt-3 inline-flex items-center gap-1 text-xs text-saffron hover:underline"
                      >
                        View full indicator →
                      </Link>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
