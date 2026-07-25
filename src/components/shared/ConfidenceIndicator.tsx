import { cn } from "@/lib/utils";

interface ConfidenceIndicatorProps {
  level: string;
  className?: string;
}

const config: Record<string, { label: string; dot: string; text: string; title: string }> = {
  official: {
    label: "Official",
    dot: "bg-emerald",
    text: "text-emerald",
    title: "Official data from the source organization",
  },
  estimated: {
    label: "Estimated",
    dot: "bg-saffron",
    text: "text-saffron",
    title: "Estimated based on available data and methodologies",
  },
  projected: {
    label: "Projected",
    dot: "bg-signal-red",
    text: "text-signal-red",
    title: "Projected value based on current trends",
  },
  interpolated: {
    label: "Interpolated",
    dot: "bg-[#CE93D8]",
    text: "text-[#CE93D8]",
    title: "Interpolated from adjacent data points",
  },
};

export function ConfidenceIndicator({ level, className }: ConfidenceIndicatorProps) {
  const c = config[level.toLowerCase()] ?? {
    label: level,
    dot: "bg-horizon",
    text: "text-paper-muted",
    title: level,
  };

  return (
    <span
      title={c.title}
      className={cn("inline-flex items-center gap-1.5", className)}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", c.dot)} />
      <span className={cn("text-[10px] font-medium", c.text)}>{c.label}</span>
    </span>
  );
}
