"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Sparkles, TrendingUp, TrendingDown } from "lucide-react";

interface AISummaryProps {
  indicators: Array<{
    name: string;
    values: Array<{
      country: { code: string; name: string };
      rank: number | null;
      score: number | null;
    }>;
  }>;
  codes: string[];
}

export function AISummary({ indicators, codes }: AISummaryProps) {
  const analysis = useMemo(() => {
    const indiaCode = "IN";
    const otherCode = codes.find((c) => c !== indiaCode);
    if (!otherCode) return null;

    const indiaLeads: Array<{ name: string; gap: number }> = [];
    const indiaTrails: Array<{ name: string; gap: number }> = [];

    for (const indicator of indicators) {
      const indiaVal = indicator.values.find((v) => v.country.code === indiaCode);
      const otherVal = indicator.values.find((v) => v.country.code === otherCode);
      if (!indiaVal || !otherVal) continue;
      if (indiaVal.rank === null || otherVal.rank === null) continue;

      const gap = otherVal.rank - indiaVal.rank;
      if (gap > 0) {
        indiaLeads.push({ name: indicator.name, gap });
      } else if (gap < 0) {
        indiaTrails.push({ name: indicator.name, gap: Math.abs(gap) });
      }
    }

    indiaLeads.sort((a, b) => b.gap - a.gap);
    indiaTrails.sort((a, b) => b.gap - a.gap);

    const total = indiaLeads.length + indiaTrails.length;
    const otherName =
      indicators[0]?.values.find((v) => v.country.code === otherCode)?.country.name ?? otherCode;

    const verdict =
      indiaLeads.length > indiaTrails.length
        ? `India outperforms ${otherName} in more indicators than it trails — showing broad strength across measured dimensions.`
        : indiaTrails.length > indiaLeads.length
        ? `India trails ${otherName} in more indicators, highlighting key areas for policy focus and reform.`
        : `India and ${otherName} are closely matched across indicators, with each leading in roughly half.`;

    return {
      otherName,
      indiaLeadsCount: indiaLeads.length,
      total,
      topLeads: indiaLeads.slice(0, 3),
      topTrails: indiaTrails.slice(0, 3),
      verdict,
    };
  }, [indicators, codes]);

  if (!analysis) return null;

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] as const } },
  };

  return (
    <motion.div
      className="glass-card ai-shimmer-border meridian-gradient relative overflow-hidden rounded-2xl p-6"
      variants={stagger}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="mb-4 flex items-center gap-2" variants={fadeUp}>
        <Sparkles className="h-5 w-5 text-saffron" />
        <h3 className="font-heading text-lg font-semibold text-paper">AI Analysis</h3>
      </motion.div>

      <motion.p
        className="mb-5 font-body text-sm text-paper-muted leading-relaxed"
        variants={fadeUp}
      >
        India leads in{" "}
        <span className="font-semibold text-saffron">{analysis.indiaLeadsCount}</span> of{" "}
        <span className="font-semibold text-paper">{analysis.total}</span> indicators vs{" "}
        <span className="font-semibold text-paper">{analysis.otherName}</span>
      </motion.p>

      {analysis.topLeads.length > 0 && (
        <motion.div className="mb-4" variants={fadeUp}>
          <p className="mb-2 type-label text-emerald flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5" />
            Top Strengths
          </p>
          <ul className="space-y-1.5">
            {analysis.topLeads.map((item) => (
              <li key={item.name} className="flex items-center gap-2 text-sm text-paper-muted">
                <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald" />
                <span className="truncate">{item.name}</span>
                <span className="ml-auto shrink-0 text-xs text-emerald">+{item.gap} ranks</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {analysis.topTrails.length > 0 && (
        <motion.div className="mb-4" variants={fadeUp}>
          <p className="mb-2 type-label text-signal-red flex items-center gap-1.5">
            <TrendingDown className="h-3.5 w-3.5" />
            Areas to Watch
          </p>
          <ul className="space-y-1.5">
            {analysis.topTrails.map((item) => (
              <li key={item.name} className="flex items-center gap-2 text-sm text-paper-muted">
                <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-signal-red" />
                <span className="truncate">{item.name}</span>
                <span className="ml-auto shrink-0 text-xs text-signal-red">-{item.gap} ranks</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      <motion.p
        className="border-t border-horizon/30 pt-4 font-body text-xs italic text-paper-muted/70 leading-relaxed"
        variants={fadeUp}
      >
        {analysis.verdict}
      </motion.p>
    </motion.div>
  );
}
