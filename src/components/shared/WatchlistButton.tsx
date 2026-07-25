"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useWatchlist } from "@/lib/hooks/useWatchlist";

interface WatchlistButtonProps {
  slug: string;
  className?: string;
  size?: "sm" | "md";
}

export function WatchlistButton({ slug, className, size = "md" }: WatchlistButtonProps) {
  const { isWatched, toggle } = useWatchlist();
  const watched = isWatched(slug);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      className={cn(
        "inline-flex items-center justify-center rounded-lg transition-all duration-200",
        size === "sm" ? "h-7 w-7" : "h-9 w-9",
        watched
          ? "bg-saffron/15 text-saffron hover:bg-saffron/25"
          : "text-paper-muted/40 hover:bg-horizon/30 hover:text-paper-muted",
        className
      )}
      aria-label={watched ? "Remove from watchlist" : "Add to watchlist"}
      title={watched ? "Remove from watchlist" : "Add to watchlist"}
    >
      <Star
        className={cn(
          size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4",
          watched && "fill-saffron"
        )}
      />
    </button>
  );
}
