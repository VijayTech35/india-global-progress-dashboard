"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function LivePulse() {
  const [lastUpdated, setLastUpdated] = useState("");

  useEffect(() => {
    const now = new Date();
    const hours = now.getHours();
    const ampm = hours >= 12 ? "PM" : "AM";
    const h = hours % 12 || 12;
    const m = now.getMinutes().toString().padStart(2, "0");
    setLastUpdated(`${h}:${m} ${ampm} today`);
  }, []);

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-emerald/20 bg-emerald/5 px-3 py-1.5">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
      </span>
      <span className="text-[11px] text-emerald/80">Live data as of {lastUpdated}</span>
    </div>
  );
}
