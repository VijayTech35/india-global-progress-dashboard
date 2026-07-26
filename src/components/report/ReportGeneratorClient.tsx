"use client";

import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import jsPDF from "jspdf";
import "jspdf-autotable";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { cn } from "@/lib/utils";
import {
  FileText, Download, Check, CheckSquare, Square,
  ChevronDown, ChevronUp, Eye, Sparkles, Building2,
} from "lucide-react";

interface IndicatorItem {
  name: string;
  slug: string;
  unit: string | null;
  sourceOrg: string;
  higherIsBetter: boolean;
  rank: number | null;
  score: number | null;
  countryCode: string | null;
  year: number;
}

interface CategoryItem {
  name: string;
  slug: string;
  icon: string | null;
  indicatorCount: number;
  indicators: IndicatorItem[];
}

interface CountryItem {
  code: string;
  name: string;
  region: string | null;
}

interface Template {
  id: string;
  name: string;
  description: string;
  icon: string;
  sections: string[];
}

const TEMPLATES: Template[] = [
  {
    id: "executive",
    name: "Executive Summary",
    description: "Key rankings, top strengths & weaknesses — 2-page brief",
    icon: "📊",
    sections: ["overview", "rankings", "strengths", "weaknesses"],
  },
  {
    id: "detailed",
    name: "Detailed Analysis",
    description: "Full indicator breakdown with scores and sources",
    icon: "📋",
    sections: ["overview", "rankings", "all-indicators", "sources"],
  },
  {
    id: "comparison",
    name: "Country Snapshot",
    description: "Focused view of one country's global standing",
    icon: "🌍",
    sections: ["overview", "rankings", "top-indicators"],
  },
];

function PdfPreview({ categories, selectedCategories, countryName, title }: {
  categories: CategoryItem[];
  selectedCategories: Set<string>;
  countryName: string;
  title: string;
}) {
  const included = categories.filter((c) => selectedCategories.has(c.slug));
  const totalIndicators = included.reduce((sum, c) => sum + c.indicatorCount, 0);
  const ranks = included.flatMap((c) =>
    c.indicators.map((i) => i.rank).filter((r): r is number => r !== null)
  );
  const avgRank = ranks.length > 0 ? Math.round(ranks.reduce((a, b) => a + b, 0) / ranks.length) : 0;
  const top5 = ranks.filter((r) => r <= 50).length;
  const bottom50 = ranks.filter((r) => r > 100).length;

  return (
    <div className="glass-card rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <Eye className="h-4 w-4 text-saffron" />
        <h3 className="type-label text-saffron">Report Preview</h3>
      </div>

      {/* Mini PDF mockup */}
      <div className="rounded-xl border border-horizon/40 bg-white p-4 shadow-lg">
        {/* Header bar */}
        <div className="flex items-center gap-2 mb-3">
          <div className="h-3 w-3 rounded-full bg-saffron" />
          <div className="h-2 flex-1 rounded-full bg-horizon/20" />
        </div>

        <div className="bg-ink rounded-lg p-3 mb-3">
          <p className="text-[8px] font-bold text-paper">{title || "India Global Report"}</p>
          <p className="text-[6px] text-paper-muted mt-0.5">{countryName} · Bharat Meridian</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="rounded-md bg-saffron/5 p-1.5 text-center">
            <p className="text-[7px] text-paper-muted">Avg Rank</p>
            <p className="text-[10px] font-bold text-saffron">#{avgRank}</p>
          </div>
          <div className="rounded-md bg-emerald/5 p-1.5 text-center">
            <p className="text-[7px] text-paper-muted">Top 50</p>
            <p className="text-[10px] font-bold text-emerald">{top5}</p>
          </div>
          <div className="rounded-md bg-signal-red/5 p-1.5 text-center">
            <p className="text-[7px] text-paper-muted">Bottom 100</p>
            <p className="text-[10px] font-bold text-signal-red">{bottom50}</p>
          </div>
        </div>

        {/* Table mockup */}
        <div className="space-y-1">
          <div className="flex gap-1">
            <div className="h-1.5 flex-1 rounded bg-saffron/20" />
            <div className="h-1.5 w-8 rounded bg-horizon/15" />
            <div className="h-1.5 w-6 rounded bg-horizon/15" />
          </div>
          {Array.from({ length: Math.min(totalIndicators, 6) }).map((_, i) => (
            <div key={i} className="flex gap-1">
              <div className="h-1.5 flex-1 rounded bg-horizon/8" />
              <div className="h-1.5 w-8 rounded bg-horizon/6" />
              <div className="h-1.5 w-6 rounded bg-horizon/6" />
            </div>
          ))}
        </div>

        <p className="text-[6px] text-center text-paper-muted/30 mt-2">
          {totalIndicators} indicators · {included.length} categories
        </p>
      </div>

      {/* Summary stats */}
      <div className="mt-4 space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-paper-muted/60">Categories</span>
          <span className="font-data font-medium text-paper">{included.length} of {categories.length}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-paper-muted/60">Indicators</span>
          <span className="font-data font-medium text-paper">{totalIndicators}</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-paper-muted/60">Average Rank</span>
          <span className="font-data font-medium text-saffron">#{avgRank}</span>
        </div>
      </div>
    </div>
  );
}

export function ReportGeneratorClient({
  categories,
  countries,
}: {
  categories: CategoryItem[];
  countries: CountryItem[];
}) {
  const [selectedCountry, setSelectedCountry] = useState("IN");
  const [selectedCategories, setSelectedCategories] = useState<Set<string>>(
    () => new Set(categories.map((c) => c.slug))
  );
  const [template, setTemplate] = useState<string>("executive");
  const [reportTitle, setReportTitle] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [expandedCat, setExpandedCat] = useState<string | null>(null);

  const countryName = useMemo(
    () => countries.find((c) => c.code === selectedCountry)?.name ?? selectedCountry,
    [countries, selectedCountry]
  );

  const toggleCategory = useCallback((slug: string) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }, []);

  const selectAll = useCallback(() => {
    setSelectedCategories(new Set(categories.map((c) => c.slug)));
  }, [categories]);

  const selectNone = useCallback(() => {
    setSelectedCategories(new Set());
  }, [categories]);

  const generatePdf = useCallback(async () => {
    setGenerating(true);
    try {
      const activeTemplate = TEMPLATES.find((t) => t.id === template);
      const included = categories.filter((c) => selectedCategories.has(c.slug));
      const allIndicators = included.flatMap((c) =>
        c.indicators
          .filter((i) => i.countryCode === selectedCountry || !i.countryCode)
          .map((i) => ({ ...i, category: c.name }))
      );

      const doc = new jsPDF();
      const w = doc.internal.pageSize.getWidth();
      const title = reportTitle || `${countryName} — Global Progress Report`;
      const date = new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });

      // Cover header
      doc.setFillColor(11, 17, 32);
      doc.rect(0, 0, w, 50, "F");
      doc.setFillColor(232, 151, 59);
      doc.rect(16, 16, 3, 18, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(20);
      doc.setTextColor(245, 241, 232);
      doc.text(title, 24, 24);
      doc.setFontSize(10);
      doc.setTextColor(180, 180, 180);
      doc.text(`${countryName} · ${activeTemplate?.name ?? "Report"}`, 24, 32);
      doc.setFontSize(7);
      doc.setTextColor(120, 120, 120);
      doc.text(`Generated by Bharat Meridian · ${date}`, 24, 40);

      let y = 60;

      // Overview section
      if (activeTemplate?.sections.includes("overview")) {
        const ranks = allIndicators
          .map((i) => i.rank)
          .filter((r): r is number => r !== null);
        const avgRank = ranks.length > 0 ? Math.round(ranks.reduce((a, b) => a + b, 0) / ranks.length) : 0;
        const scores = allIndicators
          .map((i) => i.score)
          .filter((s): s is number => s !== null);
        const avgScore = scores.length > 0 ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2) : "N/A";

        doc.setFontSize(12);
        doc.setTextColor(11, 17, 32);
        doc.setFont("helvetica", "bold");
        doc.text("Overview", 16, y);
        y += 10;

        // Stats boxes
        const boxW = 50;
        const boxH = 20;
        const stats = [
          { label: "Avg Rank", value: `#${avgRank}`, color: [232, 151, 59] as const },
          { label: "Avg Score", value: String(avgScore), color: [47, 168, 138] as const },
          { label: "Indicators", value: String(allIndicators.length), color: [124, 155, 242] as const },
        ];

        stats.forEach((stat, i) => {
          const x = 16 + i * (boxW + 8);
          doc.setFillColor(248, 245, 238);
          doc.roundedRect(x, y, boxW, boxH, 3, 3, "F");
          doc.setFontSize(7);
          doc.setTextColor(140, 140, 140);
          doc.setFont("helvetica", "normal");
          doc.text(stat.label, x + 6, y + 7);
          doc.setFontSize(14);
          doc.setFont("helvetica", "bold");
          doc.setTextColor(stat.color[0], stat.color[1], stat.color[2]);
          doc.text(stat.value, x + 6, y + 15);
        });

        y += boxH + 12;
      }

      // Rankings section
      if (activeTemplate?.sections.includes("rankings") || activeTemplate?.sections.includes("top-indicators")) {
        doc.setFontSize(12);
        doc.setTextColor(11, 17, 32);
        doc.setFont("helvetica", "bold");
        doc.text("Key Rankings", 16, y);
        y += 4;

        const ranked = allIndicators
          .filter((i) => i.rank !== null)
          .sort((a, b) => (a.rank ?? 999) - (b.rank ?? 999));

        const topN = activeTemplate?.sections.includes("top-indicators") ? ranked.slice(0, 20) : ranked.slice(0, 30);

        const tableData = topN.map((i) => [
          `#${i.rank}`,
          i.name,
          i.category,
          i.score != null ? `${i.score}` : "N/A",
          i.sourceOrg,
        ]);

        (doc as any).autoTable({
          startY: y,
          head: [["Rank", "Indicator", "Category", "Score", "Source"]],
          body: tableData,
          theme: "grid",
          styles: { fontSize: 7.5, cellPadding: 2.5, textColor: [11, 17, 32], lineColor: [220, 220, 220], lineWidth: 0.3 },
          headStyles: { fillColor: [232, 151, 59], textColor: [255, 255, 255], fontStyle: "bold" },
          alternateRowStyles: { fillColor: [248, 248, 248] },
          columnStyles: {
            0: { cellWidth: 16, halign: "center" as const },
            3: { cellWidth: 22, halign: "right" as const },
            4: { cellWidth: 38 },
          },
        });

        y = (doc as any).lastAutoTable.finalY + 12;
      }

      // Strengths & Weaknesses (Executive only)
      if (activeTemplate?.sections.includes("strengths")) {
        if (y > 250) { doc.addPage(); y = 20; }

        const ranked = allIndicators
          .filter((i) => i.rank !== null && i.higherIsBetter)
          .sort((a, b) => (a.rank ?? 999) - (b.rank ?? 999));

        doc.setFontSize(12);
        doc.setTextColor(11, 17, 32);
        doc.setFont("helvetica", "bold");
        doc.text("Top Strengths (Best Rankings)", 16, y);
        y += 4;

        const strengths = ranked.slice(0, 10).map((i) => [
          `#${i.rank}`,
          i.name,
          i.category,
        ]);

        (doc as any).autoTable({
          startY: y,
          head: [["Rank", "Indicator", "Category"]],
          body: strengths,
          theme: "grid",
          styles: { fontSize: 8, cellPadding: 3, textColor: [11, 17, 32] },
          headStyles: { fillColor: [47, 168, 138], textColor: [255, 255, 255], fontStyle: "bold" },
          columnStyles: { 0: { cellWidth: 18, halign: "center" as const } },
        });

        y = (doc as any).lastAutoTable.finalY + 12;
      }

      if (activeTemplate?.sections.includes("weaknesses")) {
        if (y > 250) { doc.addPage(); y = 20; }

        const weak = allIndicators
          .filter((i) => i.rank !== null)
          .sort((a, b) => (b.rank ?? 0) - (a.rank ?? 0));

        doc.setFontSize(12);
        doc.setTextColor(11, 17, 32);
        doc.setFont("helvetica", "bold");
        doc.text("Areas to Watch (Lowest Rankings)", 16, y);
        y += 4;

        const weaknesses = weak.slice(0, 10).map((i) => [
          `#${i.rank}`,
          i.name,
          i.category,
        ]);

        (doc as any).autoTable({
          startY: y,
          head: [["Rank", "Indicator", "Category"]],
          body: weaknesses,
          theme: "grid",
          styles: { fontSize: 8, cellPadding: 3, textColor: [11, 17, 32] },
          headStyles: { fillColor: [214, 90, 90], textColor: [255, 255, 255], fontStyle: "bold" },
          columnStyles: { 0: { cellWidth: 18, halign: "center" as const } },
        });

        y = (doc as any).lastAutoTable.finalY + 12;
      }

      // Full indicator table (Detailed only)
      if (activeTemplate?.sections.includes("all-indicators")) {
        if (y > 200) { doc.addPage(); y = 20; }

        doc.setFontSize(12);
        doc.setTextColor(11, 17, 32);
        doc.setFont("helvetica", "bold");
        doc.text("All Indicators", 16, y);
        y += 4;

        const allRows = allIndicators
          .sort((a, b) => (a.rank ?? 999) - (b.rank ?? 999))
          .map((i) => [
            i.name,
            i.category,
            i.rank != null ? `#${i.rank}` : "N/A",
            i.score != null ? `${i.score}` : "N/A",
            i.unit ?? "",
            i.sourceOrg,
          ]);

        (doc as any).autoTable({
          startY: y,
          head: [["Indicator", "Category", "Rank", "Score", "Unit", "Source"]],
          body: allRows,
          theme: "grid",
          styles: { fontSize: 6.5, cellPadding: 2, textColor: [11, 17, 32], lineColor: [220, 220, 220], lineWidth: 0.2 },
          headStyles: { fillColor: [232, 151, 59], textColor: [255, 255, 255], fontStyle: "bold", fontSize: 7 },
          alternateRowStyles: { fillColor: [248, 248, 248] },
          columnStyles: {
            0: { cellWidth: 40 },
            2: { cellWidth: 14, halign: "center" as const },
            3: { cellWidth: 18, halign: "right" as const },
            4: { cellWidth: 16 },
            5: { cellWidth: 35 },
          },
        });
      }

      // Sources section
      if (activeTemplate?.sections.includes("sources")) {
        const lastPage = doc.getNumberOfPages();
        doc.setPage(lastPage);
        const finalY = (doc as any).lastAutoTable?.finalY ?? 200;

        if (finalY > 220) {
          doc.addPage();
          doc.setPage(doc.getNumberOfPages());
        }

        const sourcesY = finalY > 220 ? 20 : finalY + 10;
        doc.setFontSize(12);
        doc.setTextColor(11, 17, 32);
        doc.setFont("helvetica", "bold");
        doc.text("Data Sources", 16, sourcesY);

        const sources = [...new Set(allIndicators.map((i) => i.sourceOrg))];
        doc.setFontSize(8);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(100, 100, 100);
        sources.forEach((src, i) => {
          doc.text(`• ${src}`, 20, sourcesY + 8 + i * 6);
        });
      }

      // Footer on all pages
      const totalPages = doc.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        const pageH = doc.internal.pageSize.getHeight();
        const pageW = doc.internal.pageSize.getWidth();
        doc.setFontSize(7);
        doc.setTextColor(140, 140, 140);
        doc.text(
          `Bharat Meridian · bharat-meridian.vercel.app · Page ${i} of ${totalPages}`,
          pageW / 2,
          pageH - 8,
          { align: "center" }
        );
      }

      const filename = `${countryName.toLowerCase().replace(/\s+/g, "-")}-report-${date.toLowerCase().replace(/\s+/g, "-")}.pdf`;
      doc.save(filename);
      setGenerated(true);
      setTimeout(() => setGenerated(false), 3000);
    } finally {
      setGenerating(false);
    }
  }, [categories, selectedCategories, selectedCountry, countryName, reportTitle, template]);

  return (
    <div className="relative z-10">
      <div className="mx-auto max-w-5xl px-6 py-10 md:py-14">
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-8 rounded-full meridian-gradient" />
            <span className="type-label text-saffron">Report Generator</span>
          </div>
          <h1 className="type-section text-paper">Generate PDF Report</h1>
          <p className="mt-2 max-w-xl text-sm text-paper-muted">
            Create a boardroom-ready PDF brief of {countryName}&apos;s global standing.
            Select categories, choose a template, and download instantly.
          </p>
        </ScrollReveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Left: Configuration */}
          <div className="lg:col-span-2 space-y-5">
            {/* Country Selector */}
            <ScrollReveal>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Building2 className="h-4 w-4 text-saffron" />
                  <h3 className="type-label text-saffron">Country</h3>
                </div>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value)}
                  className="input-premium !p-3 !pl-4 text-sm"
                >
                  {countries.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.name} ({c.code})
                    </option>
                  ))}
                </select>
              </div>
            </ScrollReveal>

            {/* Template Selector */}
            <ScrollReveal>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="h-4 w-4 text-saffron" />
                  <h3 className="type-label text-saffron">Template</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTemplate(t.id)}
                      className={cn(
                        "rounded-xl border p-4 text-left transition-all duration-200",
                        template === t.id
                          ? "border-saffron/40 bg-saffron/10 shadow-lg shadow-saffron/10"
                          : "border-horizon/30 bg-panel/40 hover:border-horizon/50 hover:bg-panel/60"
                      )}
                    >
                      <span className="text-xl">{t.icon}</span>
                      <p className={cn("mt-2 text-sm font-semibold", template === t.id ? "text-saffron" : "text-paper")}>
                        {t.name}
                      </p>
                      <p className="mt-1 text-[10px] text-paper-muted/50 leading-relaxed">{t.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* Report Title */}
            <ScrollReveal>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="h-4 w-4 text-saffron" />
                  <h3 className="type-label text-saffron">Report Title (Optional)</h3>
                </div>
                <input
                  type="text"
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  placeholder={`${countryName} — Global Progress Report`}
                  className="input-premium text-sm"
                />
              </div>
            </ScrollReveal>

            {/* Category Selection */}
            <ScrollReveal>
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <CheckSquare className="h-4 w-4 text-saffron" />
                    <h3 className="type-label text-saffron">Categories</h3>
                    <span className="text-[10px] text-paper-muted/40">
                      ({selectedCategories.size} of {categories.length} selected)
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={selectAll} className="text-[10px] text-saffron/60 hover:text-saffron transition-colors">
                      Select all
                    </button>
                    <span className="text-paper-muted/20">|</span>
                    <button onClick={selectNone} className="text-[10px] text-saffron/60 hover:text-saffron transition-colors">
                      None
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  {categories.map((cat) => {
                    const isSelected = selectedCategories.has(cat.slug);
                    const isExpanded = expandedCat === cat.slug;

                    return (
                      <div key={cat.slug} className="rounded-xl border border-horizon/20 bg-panel/30 overflow-hidden">
                        <div
                          className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-horizon/10 transition-colors"
                          onClick={() => toggleCategory(cat.slug)}
                        >
                          <button className="shrink-0">
                            {isSelected ? (
                              <CheckSquare className="h-4 w-4 text-saffron" />
                            ) : (
                              <Square className="h-4 w-4 text-paper-muted/30" />
                            )}
                          </button>
                          <span className="text-sm font-medium text-paper flex-1">{cat.name}</span>
                          <span className="text-[10px] text-paper-muted/40">{cat.indicatorCount} indicators</span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedCat(isExpanded ? null : cat.slug);
                            }}
                            className="text-paper-muted/30 hover:text-paper-muted/60 transition-colors"
                          >
                            {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                          </button>
                        </div>
                        {isExpanded && (
                          <div className="border-t border-horizon/10 px-4 py-2 space-y-1">
                            {cat.indicators.slice(0, 8).map((ind) => (
                              <div key={ind.slug} className="flex items-center justify-between text-[10px] text-paper-muted/50 py-0.5">
                                <span className="truncate max-w-[60%]">{ind.name}</span>
                                <span className="font-data">{ind.rank != null ? `#${ind.rank}` : "—"}</span>
                              </div>
                            ))}
                            {cat.indicators.length > 8 && (
                              <p className="text-[9px] text-paper-muted/30 pt-1">
                                +{cat.indicators.length - 8} more indicators
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </ScrollReveal>

            {/* Generate Button */}
            <ScrollReveal>
              <button
                onClick={generatePdf}
                disabled={generating || selectedCategories.size === 0}
                className={cn(
                  "w-full rounded-xl px-6 py-4 text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2",
                  generated
                    ? "bg-emerald text-ink shadow-lg shadow-emerald/30"
                    : selectedCategories.size === 0
                    ? "bg-horizon/30 text-paper-muted/30 cursor-not-allowed"
                    : "bg-gradient-to-r from-saffron to-saffron/80 text-ink shadow-lg shadow-saffron/20 hover:shadow-xl hover:shadow-saffron/30 hover:scale-[1.01] active:scale-[0.99]"
                )}
              >
                {generating ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />
                    Generating PDF…
                  </>
                ) : generated ? (
                  <>
                    <Check className="h-4 w-4" />
                    Downloaded!
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" />
                    Generate & Download PDF
                  </>
                )}
              </button>
            </ScrollReveal>
          </div>

          {/* Right: Preview */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <PdfPreview
                categories={categories}
                selectedCategories={selectedCategories}
                countryName={countryName}
                title={reportTitle}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
