"use client";

import Link from "next/link";
import {
  TrendingUp,
  Users,
  Landmark,
  Cpu,
  GraduationCap,
  HeartPulse,
  Leaf,
  Shield,
  Scale,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { TrendArrow } from "./TrendArrow";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  trending: TrendingUp,
  users: Users,
  landmark: Landmark,
  cpu: Cpu,
  graduation: GraduationCap,
  heart: HeartPulse,
  leaf: Leaf,
  shield: Shield,
  scale: Scale,
  globe: Globe,
};

interface CategoryCardProps {
  name: string;
  slug: string;
  icon: string;
  description: string;
  avgRank: number;
  indicatorCount: number;
  trend: "up" | "down" | "flat";
}

export function CategoryCard({
  name,
  slug,
  icon,
  description,
  avgRank,
  indicatorCount,
  trend,
}: CategoryCardProps) {
  const Icon = iconMap[icon] ?? Globe;

  return (
    <Link
      href={`/dashboard?category=${slug}`}
      className={cn(
        "group block rounded-xl border border-horizon/40 bg-panel p-6",
        "transition-all duration-200 ease-out",
        "hover:-translate-y-0.5 hover:border-emerald/30 hover:shadow-lg hover:shadow-ink/50"
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-horizon/60">
          <Icon className="h-5 w-5 text-saffron" />
        </div>
        <TrendArrow trend={trend} />
      </div>

      <h3 className="mt-4 font-heading text-lg font-semibold text-paper">
        {name}
      </h3>
      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-paper-muted">
        {description}
      </p>

      <div className="mt-5 flex items-end justify-between border-t border-horizon/40 pt-4">
        <div>
          <span className="font-heading text-3xl font-bold tracking-tight text-saffron">
            #{avgRank}
          </span>
          <span className="ml-1 text-xs text-paper-muted">avg rank</span>
        </div>
        <span className="mb-1 text-xs text-paper-muted">
          {indicatorCount} indicator{indicatorCount !== 1 ? "s" : ""}
        </span>
      </div>
    </Link>
  );
}
