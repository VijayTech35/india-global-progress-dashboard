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
import { StaggerItem } from "@/components/shared/ScrollReveal";
import { TiltCard } from "@/components/shared/TiltCard";

const categoryStyles: Record<string, { accent: string; bg: string; hoverShadow: string }> = {
  economy:       { accent: "text-saffron",      bg: "bg-saffron/10",      hoverShadow: "hover:shadow-[0_8px_30px_-4px_rgba(232,151,59,0.15)]" },
  society:       { accent: "text-emerald",       bg: "bg-emerald/10",      hoverShadow: "hover:shadow-[0_8px_30px_-4px_rgba(47,168,138,0.15)]" },
  governance:    { accent: "text-signal-red",    bg: "bg-signal-red/10",   hoverShadow: "hover:shadow-[0_8px_30px_-4px_rgba(214,90,90,0.15)]" },
  technology:    { accent: "text-[#7C9BF2]",     bg: "bg-[#7C9BF2]/10",    hoverShadow: "hover:shadow-[0_8px_30px_-4px_rgba(124,155,242,0.15)]" },
  education:     { accent: "text-[#E8973B]",     bg: "bg-[#E8973B]/10",    hoverShadow: "hover:shadow-[0_8px_30px_-4px_rgba(232,151,59,0.15)]" },
  healthcare:    { accent: "text-[#E86B8A]",     bg: "bg-[#E86B8A]/10",    hoverShadow: "hover:shadow-[0_8px_30px_-4px_rgba(232,107,138,0.15)]" },
  environment:   { accent: "text-[#4CAF50]",     bg: "bg-[#4CAF50]/10",    hoverShadow: "hover:shadow-[0_8px_30px_-4px_rgba(76,175,80,0.15)]" },
  safety:        { accent: "text-[#B0BEC5]",     bg: "bg-[#B0BEC5]/10",    hoverShadow: "hover:shadow-[0_8px_30px_-4px_rgba(176,190,197,0.15)]" },
  equality:      { accent: "text-[#CE93D8]",     bg: "bg-[#CE93D8]/10",    hoverShadow: "hover:shadow-[0_8px_30px_-4px_rgba(206,147,216,0.15)]" },
  "digital-government": { accent: "text-[#4FC3F7]", bg: "bg-[#4FC3F7]/10", hoverShadow: "hover:shadow-[0_8px_30px_-4px_rgba(79,195,247,0.15)]" },
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "trending-up": TrendingUp,
  users: Users,
  landmark: Landmark,
  cpu: Cpu,
  "graduation-cap": GraduationCap,
  "heart-pulse": HeartPulse,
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
  const style = categoryStyles[slug] ?? { accent: "text-saffron", bg: "bg-saffron/10", hoverShadow: "hover:shadow-[0_8px_30px_-4px_rgba(232,151,59,0.15)]" };

  return (
    <StaggerItem>
      <TiltCard className="h-full">
        <Link
          href={`/dashboard?category=${slug}`}
          className={cn(
            "glass-card glass-card-hover group block rounded-xl p-6 h-full",
            style.hoverShadow
          )}
        >
        <div className="flex items-start justify-between">
          <div className={cn(
            "flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300",
            style.bg,
            "group-hover:scale-110 group-hover:shadow-lg"
          )}>
            <Icon className={cn("h-5 w-5 transition-transform duration-300 group-hover:scale-110", style.accent)} />
          </div>
          <TrendArrow trend={trend} />
        </div>

        <h3 className="mt-4 font-heading text-lg font-semibold text-paper transition-colors group-hover:text-saffron">
          {name}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-paper-muted">
          {description}
        </p>

        <div className="mt-5 border-t border-horizon/40 pt-4">
          <div className="flex items-end justify-between">
            <div>
              <span className={cn("type-number-xl", style.accent)}>
                #{avgRank}
              </span>
              <span className="ml-1 text-xs text-paper-muted">avg rank</span>
            </div>
            <span className="mb-1 text-xs text-paper-muted">
              {indicatorCount} indicator{indicatorCount !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
        </Link>
      </TiltCard>
    </StaggerItem>
  );
}
