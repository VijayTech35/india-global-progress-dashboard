"use client";

import { useState, useEffect, useMemo } from "react";
import { cn } from "@/lib/utils";

interface DataFreshnessProps {
  lastUpdated?: string;
  className?: string;
}

function monthsAgo(dateStr: string) {
  const now = new Date();
  const then = new Date(dateStr);
  const totalMonths =
    (now.getFullYear() - then.getFullYear()) * 12 + (now.getMonth() - then.getMonth());
  return Math.max(0, totalMonths);
}

function nextUpdateMonth(dateStr: string) {
  const last = new Date(dateStr);
  last.setMonth(last.getMonth() + 12);
  const monthNames = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
  ];
  return `${monthNames[last.getMonth()]} ${last.getFullYear()}`;
}

export function DataFreshness({ lastUpdated = "2025-01-15", className }: DataFreshnessProps) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(interval);
  }, []);

  const months = useMemo(() => {
    const then = new Date(lastUpdated);
    return (
      (now.getFullYear() - then.getFullYear()) * 12 + (now.getMonth() - then.getMonth())
    );
  }, [lastUpdated, now]);

  const display = months <= 0 ? "Updated just now" : `Updated ${months} month${months === 1 ? "" : "s"} ago`;
  const next = nextUpdateMonth(lastUpdated);

  return (
    <div className={cn("inline-flex flex-col gap-1 text-[11px] font-body", className)}>
      <span className="inline-flex items-center gap-1.5">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald animate-[pulse-glow_2s_ease-in-out_infinite]" />
        <span className="text-paper-muted">{display}</span>
      </span>
      <span className="text-paper-muted/40">
        Next update expected: ~{next}
      </span>
    </div>
  );
}
