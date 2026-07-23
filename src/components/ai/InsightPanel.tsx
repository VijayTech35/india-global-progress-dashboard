"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Sparkles, ChevronDown } from "lucide-react";


interface InsightPanelProps {
  indicatorName: string;
  rank: number | null;
  score: number | null;
  unit: string;
  sourceOrg: string;
  category: string;
}

function SkeletonLoader() {
  return (
    <div className="space-y-2.5 animate-pulse">
      <div className="h-3 w-full rounded bg-horizon/50" />
      <div className="h-3 w-11/12 rounded bg-horizon/50" />
      <div className="h-3 w-4/5 rounded bg-horizon/50" />
    </div>
  );
}

export function InsightPanel({
  indicatorName,
  rank,
  score,
  unit,
  sourceOrg,
  category,
}: InsightPanelProps) {
  const [insight, setInsight] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isExpanded || insight || isLoading) return;

    const fetchInsight = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: `Generate a 2-3 sentence insight about India's ranking in "${indicatorName}" (${category} category). Current rank: ${rank}, score: ${score} ${unit}. Source: ${sourceOrg}.`,
          }),
        });

        if (!res.ok) throw new Error("Failed to generate insight");

        const data = await res.json();
        setInsight(data.answer || data.response || "No insight available.");
      } catch {
        setError("Unable to generate AI insight at this time.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchInsight();
  }, [isExpanded, insight, isLoading, indicatorName, rank, score, unit, sourceOrg, category]);

  const contentVariants = prefersReducedMotion
    ? { collapsed: { height: 0, opacity: 0 }, expanded: { height: "auto", opacity: 1 } }
    : {
        collapsed: { height: 0, opacity: 0 },
        expanded: { height: "auto", opacity: 1, transition: { duration: 0.25, ease: "easeOut" as const } },
      };

  return (
    <div className="overflow-hidden rounded-xl border border-horizon/40 bg-panel">
      <button
        onClick={() => setIsExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-horizon/20"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-saffron/10">
            <Sparkles className="size-4 text-saffron" />
          </div>
          <span className="font-heading text-sm font-semibold text-paper">
            AI Insight
          </span>
        </div>
        <motion.div
          animate={isExpanded ? { rotate: 180 } : { rotate: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
        >
          <ChevronDown className="size-4 text-paper-muted" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            key="insight-content"
            variants={contentVariants}
            initial="collapsed"
            animate="expanded"
            exit="collapsed"
            className="overflow-hidden"
          >
            <div className="border-t border-horizon/30 px-4 py-4">
              {isLoading && <SkeletonLoader />}

              {error && (
                <p className="text-sm text-signal-red">{error}</p>
              )}

              {insight && !isLoading && (
                <p className="text-sm leading-relaxed text-paper-muted">
                  {insight}
                </p>
              )}

              <div className="mt-3 flex items-center justify-between">
                <span className="inline-flex items-center gap-1 rounded-full bg-saffron/10 px-2 py-0.5 text-[10px] font-medium text-saffron">
                  <Sparkles className="size-2.5" />
                  Powered by AI
                </span>
                <span className="text-[10px] text-paper-muted">
                  based on: {sourceOrg}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
