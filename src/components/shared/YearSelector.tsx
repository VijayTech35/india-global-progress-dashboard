"use client";

import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface YearSelectorProps {
  years: number[];
  selected: number;
  onChange: (year: number) => void;
  className?: string;
}

export function YearSelector({ years, selected, onChange, className }: YearSelectorProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  if (years.length <= 1) return null;

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-lg border border-horizon/40 bg-panel px-3 py-1.5 text-xs font-medium text-paper transition-all hover:border-saffron/40"
        aria-label={`Select year (currently ${selected})`}
        aria-expanded={open}
      >
        <span className="text-paper-muted/60">Year:</span>
        <span className="font-data text-saffron">{selected}</span>
        <ChevronDown className={cn("h-3 w-3 text-paper-muted transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 max-h-48 w-24 overflow-auto rounded-xl border border-horizon/60 bg-panel shadow-xl shadow-ink/60">
          {years.map((year) => (
            <button
              key={year}
              onClick={() => { onChange(year); setOpen(false); }}
              className={cn(
                "flex w-full items-center justify-center px-3 py-2 text-xs font-data transition-colors",
                year === selected
                  ? "bg-saffron/15 text-saffron"
                  : "text-paper-muted hover:bg-horizon/30 hover:text-paper"
              )}
            >
              {year}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
