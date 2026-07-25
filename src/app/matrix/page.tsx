"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { cn } from "@/lib/utils";

interface MatrixIndicator {
  slug: string;
  name: string;
  category: string;
  values: Array<{ code: string; rank: number | null }>;
}

const POPULAR_CODES = ["IN", "US", "CN", "GB", "DE", "JP", "BR", "AU", "FR", "KR"];
const CODE_NAMES: Record<string, string> = {
  IN: "India", US: "USA", CN: "China", GB: "UK", DE: "Germany", JP: "Japan", BR: "Brazil", AU: "Australia", FR: "France", KR: "S.Korea",
};

export default function MatrixPage() {
  usePageTitle("Comparison Matrix");
  const [indicators, setIndicators] = useState<MatrixIndicator[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/indicators")
      .then((r) => r.json())
      .then((cats) => {
        const flat = cats.flatMap((cat: any) =>
          cat.indicators.slice(0, 3).map((ind: any) => ({
            slug: ind.slug,
            name: ind.name.length > 18 ? ind.name.slice(0, 16) + "..." : ind.name,
            category: cat.name,
            values: (ind.values ?? []).map((v: any) => ({ code: v.country?.code ?? v.code, rank: v.rank })),
          }))
        );
        setIndicators(flat.slice(0, 15));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getRank = (ind: MatrixIndicator, code: string) => {
    const v = ind.values.find((v) => v.code === code);
    return v?.rank ?? null;
  };

  const getCellColor = (rank: number | null) => {
    if (rank == null) return "bg-horizon/10 text-paper-muted/30";
    if (rank <= 10) return "bg-emerald/15 text-emerald";
    if (rank <= 30) return "bg-saffron/15 text-saffron";
    if (rank <= 60) return "bg-yellow-400/10 text-yellow-400";
    return "bg-signal-red/10 text-signal-red/70";
  };

  return (
    <div className="relative z-10">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <Breadcrumb items={[{ label: "Matrix" }]} />
        <ScrollReveal>
          <h1 className="type-section text-paper">Comparison Matrix</h1>
          <p className="mt-2 text-sm text-paper-muted">All countries vs all indicators at a glance</p>
        </ScrollReveal>

        {loading ? (
          <div className="mt-8 glass-card rounded-2xl p-8 animate-pulse h-96" />
        ) : (
          <ScrollReveal>
            <div className="mt-8 overflow-x-auto rounded-2xl glass-card">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-horizon/40 bg-horizon/10">
                    <th className="sticky left-0 z-10 bg-panel px-3 py-3 text-left type-label text-paper-muted/60">Indicator</th>
                    {POPULAR_CODES.map((code) => (
                      <th key={code} className="px-3 py-3 text-center type-label text-paper-muted/60">
                        <div>{code}</div>
                        <div className="text-[9px] normal-case tracking-normal text-paper-muted/30">{CODE_NAMES[code]}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {indicators.map((ind, idx) => (
                    <tr key={ind.slug} className={cn("border-b border-horizon/10 last:border-0", idx % 2 === 1 ? "bg-horizon/5" : "")}>
                      <td className="sticky left-0 z-10 bg-panel px-3 py-2.5 font-medium text-paper whitespace-nowrap">
                        {ind.name}
                        <span className="ml-1.5 text-[10px] text-paper-muted/30">{ind.category}</span>
                      </td>
                      {POPULAR_CODES.map((code) => {
                        const rank = getRank(ind, code);
                        return (
                          <td key={code} className="px-3 py-2.5 text-center">
                            <span className={cn("inline-flex h-7 min-w-[2rem] items-center justify-center rounded-lg font-data font-bold", getCellColor(rank))}>
                              {rank != null ? `#${rank}` : "—"}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        )}
      </div>
    </div>
  );
}
