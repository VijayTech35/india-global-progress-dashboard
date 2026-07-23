"use client";

import { useState, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Trophy,
  AlertTriangle,
  TrendingUp,
  Download,
  Share2,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Indicator {
  name: string;
  category: string;
  rank: number;
  score: number;
  trend: string;
  sourceOrg: string;
}

interface ReportCardProps {
  indicators: Indicator[];
}

function staggerDelay(i: number, prefersReducedMotion: boolean | null) {
  return prefersReducedMotion ? 0 : i * 0.08;
}

export function ReportCard({ indicators }: ReportCardProps) {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const sorted = [...indicators].sort((a, b) => a.rank - b.rank);
  const strengths = sorted.slice(0, 5);
  const weaknesses = [...sorted].reverse().slice(0, 5);

  const movers = [...indicators]
    .filter((ind) => ind.trend === "up" || ind.trend === "down")
    .sort((a, b) => {
      const aVal = a.trend === "up" ? -a.rank : a.rank;
      const bVal = b.trend === "up" ? -b.rank : b.rank;
      return aVal - bVal;
    })
    .slice(0, 5);

  const avgRank =
    indicators.length > 0
      ? Math.round(
          indicators.reduce((sum, ind) => sum + ind.rank, 0) / indicators.length
        )
      : 0;

  const topCount = strengths.filter((s) => s.rank <= 50).length;
  const bottomCount = weaknesses.filter((w) => w.rank > 100).length;

  const summary = `India holds an average rank of ${avgRank} across ${indicators.length} tracked global indices. ${topCount} indicator${topCount !== 1 ? "s" : ""} rank in the top 50, signaling competitive strengths. ${bottomCount} indicator${bottomCount !== 1 ? "s" : ""} rank beyond 100, highlighting priority areas for development. Key strengths include ${strengths
    .slice(0, 3)
    .map((s) => s.name)
    .join(", ")}.`;

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Silently fail if clipboard not available
    }
  };

  const sectionVariants = prefersReducedMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } };

  return (
    <>
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          .report-card-print, .report-card-print * { visibility: visible !important; }
          .report-card-print { position: absolute; left: 0; top: 0; width: 100%; padding: 2rem; background: #0B1120 !important; }
          .no-print { display: none !important; }
        }
      `}</style>

      <div ref={cardRef} className="report-card-print">
        <motion.div
          initial={prefersReducedMotion ? undefined : "hidden"}
          animate="visible"
          variants={prefersReducedMotion ? undefined : { hidden: {} }}
          className="overflow-hidden rounded-2xl border border-horizon/40 bg-panel"
        >
          <div className="relative overflow-hidden bg-ink px-6 py-8 text-center">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute -left-20 -top-20 size-64 rounded-full bg-saffron/30 blur-3xl" />
              <div className="absolute -bottom-20 -right-20 size-64 rounded-full bg-emerald/30 blur-3xl" />
            </div>

            <motion.div
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: staggerDelay(0, prefersReducedMotion) }}
              className="relative"
            >
              <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-xl bg-saffron/15">
                <Trophy className="size-6 text-saffron" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-paper">
                India&apos;s Development Report Card 2025
              </h2>
              <p className="mt-1 text-sm text-paper-muted">
                Bharat Meridian &middot; {indicators.length} indicators &middot; Average rank #{avgRank}
              </p>
            </motion.div>
          </div>

          <div className="space-y-6 p-6">
            <motion.div
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: staggerDelay(1, prefersReducedMotion) }}
            >
              <div className="mb-3 flex items-center gap-2">
                <div className="flex size-7 items-center justify-center rounded-lg bg-emerald/15">
                  <Trophy className="size-3.5 text-emerald" />
                </div>
                <h3 className="font-heading text-sm font-semibold text-paper">
                  Strengths — Top 5
                </h3>
              </div>
              <div className="space-y-2">
                {strengths.map((ind, i) => (
                  <div
                    key={ind.name}
                    className="flex items-center justify-between rounded-lg bg-horizon/25 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-6 items-center justify-center rounded-md bg-emerald/10 font-data text-xs font-bold text-emerald">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-paper">
                          {ind.name}
                        </p>
                        <p className="text-[10px] text-paper-muted">
                          {ind.category} &middot; {ind.sourceOrg}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-data text-sm font-bold text-emerald">
                        #{ind.rank}
                      </span>
                      {ind.trend === "up" && (
                        <span className="ml-1 text-[10px] text-emerald">↑</span>
                      )}
                      {ind.trend === "down" && (
                        <span className="ml-1 text-[10px] text-signal-red">↓</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: staggerDelay(2, prefersReducedMotion) }}
            >
              <div className="mb-3 flex items-center gap-2">
                <div className="flex size-7 items-center justify-center rounded-lg bg-signal-red/15">
                  <AlertTriangle className="size-3.5 text-signal-red" />
                </div>
                <h3 className="font-heading text-sm font-semibold text-paper">
                  Weaknesses — Bottom 5
                </h3>
              </div>
              <div className="space-y-2">
                {weaknesses.map((ind, i) => (
                  <div
                    key={ind.name}
                    className="flex items-center justify-between rounded-lg bg-horizon/25 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-6 items-center justify-center rounded-md bg-signal-red/10 font-data text-xs font-bold text-signal-red">
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-sm font-medium text-paper">
                          {ind.name}
                        </p>
                        <p className="text-[10px] text-paper-muted">
                          {ind.category} &middot; {ind.sourceOrg}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-data text-sm font-bold text-signal-red">
                        #{ind.rank}
                      </span>
                      {ind.trend === "up" && (
                        <span className="ml-1 text-[10px] text-emerald">↑</span>
                      )}
                      {ind.trend === "down" && (
                        <span className="ml-1 text-[10px] text-signal-red">↓</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {movers.length > 0 && (
              <motion.div
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: staggerDelay(3, prefersReducedMotion) }}
              >
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex size-7 items-center justify-center rounded-lg bg-saffron/15">
                    <TrendingUp className="size-3.5 text-saffron" />
                  </div>
                  <h3 className="font-heading text-sm font-semibold text-paper">
                    Biggest Movers
                  </h3>
                </div>
                <div className="space-y-2">
                  {movers.map((ind) => (
                    <div
                      key={ind.name}
                      className="flex items-center justify-between rounded-lg bg-horizon/25 px-3.5 py-2.5"
                    >
                      <div>
                        <p className="text-sm font-medium text-paper">
                          {ind.name}
                        </p>
                        <p className="text-[10px] text-paper-muted">
                          {ind.category}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "font-data text-xs font-bold",
                            ind.trend === "up" ? "text-emerald" : "text-signal-red"
                          )}
                        >
                          #{ind.rank}
                        </span>
                        <span
                          className={cn(
                            "text-lg",
                            ind.trend === "up" ? "text-emerald" : "text-signal-red"
                          )}
                        >
                          {ind.trend === "up" ? "↑" : "↓"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: staggerDelay(4, prefersReducedMotion) }}
            >
              <div className="rounded-xl border border-horizon/30 bg-horizon/15 p-4">
                <p className="text-sm leading-relaxed text-paper-muted">
                  {summary}
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: staggerDelay(5, prefersReducedMotion) }}
              className="no-print flex items-center gap-3 pt-2"
            >
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 rounded-xl bg-saffron px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-saffron/90"
              >
                <Download className="size-4" />
                Export as PDF
              </button>
              <button
                onClick={handleShare}
                className="flex items-center gap-2 rounded-xl border border-horizon/50 bg-horizon/30 px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-horizon/50"
              >
                {copied ? (
                  <>
                    <Check className="size-4 text-emerald" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Share2 className="size-4" />
                    Share
                  </>
                )}
              </button>
            </motion.div>

            <p className="no-print text-center text-[10px] text-paper-muted/50">
              Generated by Bharat Meridian &middot; bharat-meridian.vercel.app
            </p>
          </div>
        </motion.div>
      </div>
    </>
  );
}
