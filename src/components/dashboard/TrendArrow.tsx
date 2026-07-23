"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrendArrowProps {
  trend: "up" | "down" | "flat";
  label?: string;
}

export function TrendArrow({ trend, label }: TrendArrowProps) {
  const config = {
    up: {
      Icon: TrendingUp,
      color: "text-emerald",
    },
    down: {
      Icon: TrendingDown,
      color: "text-signal-red",
    },
    flat: {
      Icon: Minus,
      color: "text-horizon",
    },
  };

  const { Icon, color } = config[trend];

  return (
    <span className={cn("inline-flex items-center gap-1", color)}>
      <Icon className="h-3.5 w-3.5" strokeWidth={2.5} />
      {label && (
        <span className="text-xs font-medium text-paper-muted">{label}</span>
      )}
    </span>
  );
}
