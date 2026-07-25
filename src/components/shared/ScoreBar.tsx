"use client";

import { cn } from "@/lib/utils";

interface ScoreBarProps {
  value: number;
  max?: number;
  label?: string;
  color?: string;
  showValue?: boolean;
  className?: string;
}

export function ScoreBar({ value, max = 100, label, color, showValue = true, className }: ScoreBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  const barColor = color ?? (pct >= 70 ? "bg-emerald" : pct >= 40 ? "bg-saffron" : "bg-signal-red");
  const glowColor = color ? "" : pct >= 70 ? "shadow-emerald/20" : pct >= 40 ? "shadow-saffron/20" : "shadow-signal-red/20";

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between">
          {label && <span className="type-label text-paper-muted/50">{label}</span>}
          {showValue && <span className="type-number text-xs font-bold text-paper">{Math.round(value)}</span>}
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-horizon/30">
        <div
          className={cn("h-full rounded-full transition-all duration-1000 ease-out", barColor, `shadow-lg ${glowColor}`)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
