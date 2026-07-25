"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useWatchlist } from "@/lib/hooks/useWatchlist";
import { useToast } from "@/components/shared/Toast";
import { WatchlistButton } from "@/components/shared/WatchlistButton";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { SourceBadge } from "@/components/shared/SourceBadge";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { Star, ArrowLeft, Trash2, Download, Upload } from "lucide-react";

interface WatchedIndicator {
  slug: string;
  name: string;
  rank: number | null;
  score: number | null;
  unit: string;
  sourceOrg: string;
  higherIsBetter: boolean;
  category: string;
}

export default function WatchlistPage() {
  usePageTitle("Watchlist");
  const { watchlist, toggle } = useWatchlist();
  const [indicators, setIndicators] = useState<WatchedIndicator[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const exportWatchlist = () => {
    const data = JSON.stringify(watchlist, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bharat-meridian-watchlist.json";
    a.click();
    URL.revokeObjectURL(url);
    toast("Watchlist exported", "success");
  };

  const importWatchlist = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target?.result as string);
        if (Array.isArray(imported)) {
          const merged = [...new Set([...watchlist, ...imported])];
          localStorage.setItem("bm-watchlist", JSON.stringify(merged));
          window.location.reload();
          toast(`Imported ${imported.length} indicators`, "success");
        } else {
          toast("Invalid watchlist file", "error");
        }
      } catch {
        toast("Failed to parse file", "error");
      }
    };
    reader.readAsText(file);
  };

  useEffect(() => {
    if (watchlist.length === 0) {
      setIndicators([]);
      setLoading(false);
      return;
    }

    Promise.all(
      watchlist.map((slug) =>
        fetch(`/api/indicators/${slug}`)
          .then((r) => r.json())
          .then((d) => ({
            slug: d.slug,
            name: d.name,
            rank: d.india?.rank ?? null,
            score: d.india?.score ?? null,
            unit: d.unit ?? "",
            sourceOrg: d.sourceOrg,
            higherIsBetter: d.higherIsBetter,
            category: d.category,
          }))
          .catch(() => null)
      )
    ).then((results) => {
      setIndicators(results.filter(Boolean) as WatchedIndicator[]);
      setLoading(false);
    });
  }, [watchlist]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative z-10"
    >
      <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <Link
          href="/dashboard"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-paper-muted transition hover:text-saffron"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="heading-bar font-heading text-3xl font-bold text-paper">
            My Watchlist
          </h1>
          <p className="mt-3 text-sm text-paper-muted">
            {watchlist.length} indicator{watchlist.length !== 1 ? "s" : ""} tracked
          </p>
          {watchlist.length > 0 && (
            <div className="mt-4 flex gap-2">
              <button onClick={exportWatchlist} className="btn-secondary !py-2 !px-3 !text-xs">
                <Download className="h-3.5 w-3.5" /> Export
              </button>
              <button onClick={() => fileInputRef.current?.click()} className="btn-secondary !py-2 !px-3 !text-xs">
                <Upload className="h-3.5 w-3.5" /> Import
              </button>
              <input ref={fileInputRef} type="file" accept=".json" onChange={importWatchlist} className="hidden" />
            </div>
          )}
        </div>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="glass-card animate-pulse rounded-xl p-5">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="h-5 w-48 rounded bg-horizon/40" />
                    <div className="h-3 w-24 rounded bg-horizon/30" />
                  </div>
                  <div className="h-8 w-16 rounded bg-horizon/40" />
                </div>
              </div>
            ))}
          </div>
        ) : watchlist.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 glass-card rounded-2xl">
            <Star className="mb-4 h-12 w-12 text-paper-muted/20" />
            <p className="text-lg font-medium text-paper-muted">No indicators watched</p>
            <p className="mt-1 text-sm text-paper-muted/60">
              Star any indicator from the dashboard to track it here
            </p>
            <Link
              href="/dashboard"
              className="btn-primary mt-6"
            >
              Browse Dashboard
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {indicators.map((ind) => (
                <motion.div
                  key={ind.slug}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <Link
                    href={`/indicators/${ind.slug}`}
                    className="glass-card glass-card-hover group flex items-center justify-between rounded-xl p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="truncate font-heading text-sm font-semibold text-paper transition-colors group-hover:text-saffron">
                          {ind.name}
                        </h3>
                        <span className="inline-block rounded-md bg-horizon/40 px-2 py-0.5 text-[10px] font-medium text-paper-muted/70">
                          {ind.category}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <SourceBadge organization={ind.sourceOrg} />
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-heading text-2xl font-bold text-saffron">
                          {ind.rank != null ? (
                            <AnimatedNumber value={ind.rank} prefix="#" />
                          ) : (
                            "\u2014"
                          )}
                        </div>
                        {ind.score != null && (
                          <span className="font-data text-xs text-paper-muted">
                            {ind.score}{ind.unit}
                          </span>
                        )}
                      </div>
                      <WatchlistButton slug={ind.slug} />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </motion.div>
  );
}
