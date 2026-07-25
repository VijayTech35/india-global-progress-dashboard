"use client";

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface CounterRibbonProps {
  items: { label: string; value: number; prefix?: string; suffix?: string; color?: string }[];
}

export function CounterRibbon({ items }: CounterRibbonProps) {
  const [visibleIndex, setVisibleIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleIndex((prev) => (prev + 1) % items.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [items.length]);

  return (
    <div ref={containerRef} className="relative h-10 overflow-hidden">
      {items.map((item, i) => (
        <div
          key={item.label}
          className={cn(
            "absolute inset-0 flex items-center justify-center gap-2 transition-all duration-500",
            i === visibleIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <span className="type-label text-paper-muted/40">{item.label}</span>
          <span className={cn("font-data text-lg font-bold", item.color ?? "text-saffron")}>
            {item.prefix ?? "#"}{item.value.toLocaleString()}{item.suffix ?? ""}
          </span>
        </div>
      ))}
    </div>
  );
}
