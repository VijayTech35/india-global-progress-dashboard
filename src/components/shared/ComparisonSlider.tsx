"use client";

import { useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { ArrowLeftRight } from "lucide-react";

interface ComparisonSliderProps {
  leftLabel: string;
  rightLabel: string;
  leftValue: string;
  rightValue: string;
  leftColor?: string;
  rightColor?: string;
}

export function ComparisonSlider({
  leftLabel,
  rightLabel,
  leftValue,
  rightValue,
  leftColor = "text-saffron",
  rightColor = "text-emerald",
}: ComparisonSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(10, Math.min(90, x)));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      className="relative h-32 cursor-col-resize select-none overflow-hidden rounded-xl border border-horizon/30 bg-panel"
    >
      {/* Left side */}
      <div
        className="absolute inset-y-0 left-0 flex flex-col items-center justify-center bg-saffron/10 border-r border-saffron/20 transition-all"
        style={{ width: `${position}%` }}
      >
        <span className="type-label text-paper-muted/50">{leftLabel}</span>
        <span className={cn("type-number-xl mt-1", leftColor)}>{leftValue}</span>
      </div>

      {/* Right side */}
      <div
        className="absolute inset-y-0 right-0 flex flex-col items-center justify-center bg-emerald/10"
        style={{ width: `${100 - position}%` }}
      >
        <span className="type-label text-paper-muted/50">{rightLabel}</span>
        <span className={cn("type-number-xl mt-1", rightColor)}>{rightValue}</span>
      </div>

      {/* Divider */}
      <div
        className="absolute inset-y-0 w-0.5 bg-paper/40 z-10"
        style={{ left: `${position}%` }}
      >
        <div className="absolute -top-2 -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-panel border border-horizon/40 text-paper-muted">
          <ArrowLeftRight className="h-3 w-3" />
        </div>
      </div>
    </div>
  );
}
