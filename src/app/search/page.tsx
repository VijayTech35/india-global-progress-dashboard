"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { Search as SearchIcon, X } from "lucide-react";
import { SearchEmptyState } from "@/components/illustrations/EmptyStates";
import { cn } from "@/lib/utils";

interface SearchResult {
  slug: string;
  name: string;
  category: string;
  rank: number | null;
  score: number | null;
}

interface CategoryData {
  name: string;
  slug: string;
  _count: { indicators: number };
}

export default function SearchPage() {
  usePageTitle("Search");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searched, setSearched] = useState(false);
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    fetch("/api/search")
      .then((r) => r.json())
      .catch(() => {});
  }, []);

  useEffect(() => {
    fetch("/api/indicators")
      .then((r) => r.json())
      .then((data: { name: string; slug: string; indicators: unknown[] }[]) => {
        setCategories(
          data.map((c) => ({
            name: c.name,
            slug: c.slug,
            _count: { indicators: c.indicators.length },
          }))
        );
      })
      .catch(() => {});
  }, []);

  const allCategoryNames = categories.map((c) => c.name);
  const categoryOptions = ["All", ...allCategoryNames];

  const doSearch = useCallback(
    (q: string, category: string) => {
      if (!q.trim()) {
        setResults([]);
        setSearched(false);
        return;
      }
      setLoading(true);
      setSearched(true);
      const catParam =
        category !== "All" ? `&category=${encodeURIComponent(category)}` : "";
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

  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  useEffect(() => {
    setSelectedIndex(0);
  }, [results]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter" && results[selectedIndex]) {
        window.location.href = `/indicators/${results[selectedIndex].slug}`;
      }
    },
    [results, selectedIndex]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-ink relative z-10"
    >
      <div className="mx-auto max-w-4xl px-4 py-12">
        <div className="mb-8 text-center">
          <h1 className="type-section text-paper">Search Indicators</h1>
          <p className="mt-3 text-sm text-paper-muted">
            Find global development metrics across 190+ countries
          </p>
        </div>

        <div className="relative mb-6">
          <SearchIcon className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-saffron/60" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search indicators, countries, or sources..."
            className="input-premium"
            aria-label="Search indicators"
            aria-activedescendant={results[selectedIndex] ? `result-${results[selectedIndex].slug}` : undefined}
            aria-controls="search-results"
            role="combobox"
            aria-expanded={results.length > 0}
          />
          {query && (
            <button
              onClick={() => {
                setQuery("");
                setResults([]);
                setSearched(false);
                inputRef.current?.focus();
              }}
              className="absolute inset-y-0 right-0 flex items-center pr-4 text-paper-muted hover:text-saffron transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {categoryOptions.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={cn(
                "rounded-xl px-4 py-2 text-xs font-medium transition-all duration-200",
                activeCategory === cat
                  ? "bg-saffron/15 text-saffron shadow-sm shadow-saffron/10"
                  : "border border-horizon/30 bg-panel/50 text-paper-muted hover:border-horizon/50 hover:text-paper"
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
              <SearchIcon className="mb-4 h-12 w-12 text-paper-muted/20" />
              <p className="text-lg font-medium text-paper-muted">
                No results found
              </p>
              <p className="mt-1 text-sm text-paper-muted/60">
                Try a different search term or category
              </p>
            </motion.div>
          ) : results.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2" id="search-results" role="listbox" aria-label="Search results">
               {results.map((item, i) => (
                <motion.div
                  key={item.slug}
                  id={`result-${item.slug}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  role="option"
                  aria-selected={i === selectedIndex}
                >
                  <Link
                    href={`/indicators/${item.slug}`}
                    className={cn(
                      "glass-card block rounded-xl p-4 transition-all",
                      i === selectedIndex ? "glass-card-hover ring-2 ring-saffron/30" : "hover:glass-card-hover"
                    )}
                  >
                    <div className="mb-2 flex items-start justify-between">
                      <h3 className="text-sm font-semibold text-paper">
                        {item.name}
                      </h3>
                      {item.rank != null && (
                        <span className="shrink-0 ml-3 rounded-lg bg-saffron/15 px-2.5 py-1 text-xs font-bold text-saffron">
                          #{item.rank}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-lg bg-horizon/40 px-2 py-0.5 text-xs text-paper-muted">
                        {item.category}
                      </span>
                      {item.score != null && (
                        <span className="font-data text-xs text-emerald">
                          Score: {item.score.toFixed(1)}
                        </span>
                      )}
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              key="initial"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <SearchEmptyState />
              <p className="mt-4 text-sm text-paper-muted">
                Start typing to search indicators
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
