import { cn } from "@/lib/utils";

interface ConfidenceIndicatorProps {
  level: string;
  className?: string;
}

const config: Record<string, { label: string; dot: string; text: string }> = {
  official: {
    label: "Official",
    dot: "bg-emerald",
    text: "text-emerald",
  },
  estimated: {
    label: "Estimated",
    dot: "bg-saffron",
    text: "text-saffron",
  },
  projected: {
    label: "Projected",
    dot: "bg-signal-red",
    text: "text-signal-red",
  },
  "interpolated": {
    label: "Interpolated",
    dot: "bg-signal-red",
    text: "text-signal-red",
  },
};

export function ConfidenceIndicator({ level, className }: ConfidenceIndicatorProps) {
  const c = config[level.toLowerCase()] ?? {
    label: level,
    dot: "bg-horizon",
    text: "text-paper-muted",
  };

  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", c.dot)} />
      <span className={cn("text-[10px] font-medium", c.text)}>{c.label}</span>
    </span>
  );
}
