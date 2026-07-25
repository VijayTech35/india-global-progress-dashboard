"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";

interface SparklineProps {
  data: number[];
  color?: string;
  className?: string;
}

export function Sparkline({ data, color = "#E8973B", className }: SparklineProps) {
  const width = 120;
  const height = 24;
  const padding = 2;

  const path = useMemo(() => {
    if (data.length < 2) return "";
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const stepX = (width - padding * 2) / (data.length - 1);

    return data
      .map((val, i) => {
        const x = padding + i * stepX;
        const y = height - padding - ((val - min) / range) * (height - padding * 2);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }, [data]);

  const fillPath = useMemo(() => {
    if (!path) return "";
    return `${path} L${width - padding},${height} L${padding},${height} Z`;
  }, [path]);

  const lastPoint = useMemo(() => {
    if (data.length < 2) return null;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const stepX = (width - padding * 2) / (data.length - 1);
    return {
      x: padding + (data.length - 1) * stepX,
      y: height - padding - ((data[data.length - 1] - min) / range) * (height - padding * 2),
    };
  }, [data]);

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sp-${data.join(",")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.2" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {fillPath && <path d={fillPath} fill={`url(#sp-${data.join(",")})`} />}
      {path && (
        <path
          d={path}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {lastPoint && (
        <circle cx={lastPoint.x} cy={lastPoint.y} r="2" fill={color} />
      )}
    </svg>
  );
}
