"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface SearchResult {
  slug: string;
  name: string;
  category: string;
  rank: number | null;
  score: number | null;
}

const CATEGORIES = [
  "All",
  "Development",
  "Economy",
  "Education",
  "Health",
  "Technology",
];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searched, setSearched] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const doSearch = useCallback(
    (q: string, category: string) => {
      if (!q.trim()) {
        setResults([]);
        setSearched(false);
        return;
      }
      setLoading(true);
      setSearched(true);
      const catParam = category !== "All" ? `&category=${encodeURIComponent(category)}` : "";
      fetch(`/api/search?q=${encodeURIComponent(q)}${catParam}`)
        .then((r) => r.json())
        .then((data: SearchResult[]) => {
          setResults(data);
          setLoading(false);
        })
        .catch(() => {
          setResults([]);
          setLoading(false);
        });
    },
    []
  );

  const handleQueryChange = useCallback(
    (value: string) => {
      setQuery(value);
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        doSearch(value, activeCategory);
      }, 300);
    },
    [activeCategory, doSearch]
  );

  const handleCategoryChange = useCallback(
    (cat: string) => {
      setActiveCategory(cat);
      if (query.trim()) doSearch(query, cat);
    },
    [query, doSearch]
  );

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-ink"
    >
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-paper">Search Indicators</h1>
          <p className="mt-2 text-sm text-paper/50">
            Find global development metrics across 190+ countries
          </p>
        </div>

        <div className="relative mb-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
            <svg
              className="h-5 w-5 text-paper/30"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search indicators..."
            className="w-full rounded-xl border border-horizon bg-panel py-4 pl-12 pr-4 text-paper placeholder:text-paper/30 focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
          />
          {query && (
            <button
              onClick={() => {
                setQuery("");
                setResults([]);
                setSearched(false);
                inputRef.current?.focus();
              }}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-paper/30 hover:text-paper"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition",
                activeCategory === cat
                  ? "bg-saffron text-ink"
                  : "border border-horizon bg-panel text-paper/50 hover:border-saffron hover:text-paper"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center py-20"
            >
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-saffron border-t-transparent" />
            </motion.div>
          ) : searched && results.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <svg
                className="mb-4 h-12 w-12 text-paper/15"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <p className="text-lg font-medium text-paper/40">
                No results found
              </p>
              <p className="mt-1 text-sm text-paper/25">
                Try a different search term or category
              </p>
            </motion.div>
          ) : results.length > 0 ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-3 sm:grid-cols-2"
            >
              {results.map((item, i) => (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                >
                  <Link
                    href={`/indicators/${item.slug}`}
                    className="block rounded-xl border border-horizon bg-panel p-4 transition hover:border-saffron/60 hover:bg-panel/80"
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <h3 className="text-sm font-semibold text-paper">
                        {item.name}
                      </h3>
                      {item.rank != null && (
                        <span className="shrink-0 ml-3 rounded bg-saffron/15 px-2 py-0.5 text-xs font-bold text-saffron">
                          #{item.rank}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded bg-horizon px-2 py-0.5 text-xs text-paper/40">
                        {item.category}
                      </span>
                      {item.score != null && (
                        <span className="text-xs text-emerald">
                          Score: {item.score.toFixed(1)}
                        </span>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="initial"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <svg
                className="mb-4 h-16 w-16 text-paper/10"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                />
              </svg>
              <p className="text-sm text-paper/25">
                Start typing to search indicators
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
