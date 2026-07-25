"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "bm-watchlist";

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setWatchlist(JSON.parse(stored));
      }
    } catch {}
  }, []);

  const persist = useCallback((list: string[]) => {
    setWatchlist(list);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {}
  }, []);

  const toggle = useCallback(
    (slug: string) => {
      persist(
        watchlist.includes(slug)
          ? watchlist.filter((s) => s !== slug)
          : [...watchlist, slug]
      );
    },
    [watchlist, persist]
  );

  const isWatched = useCallback(
    (slug: string) => watchlist.includes(slug),
    [watchlist]
  );

  return { watchlist, toggle, isWatched, count: watchlist.length };
}
