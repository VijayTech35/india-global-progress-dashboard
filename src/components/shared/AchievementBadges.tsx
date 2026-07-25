"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Trophy, Star, Zap, Target, Globe, BarChart3, TrendingUp, Award } from "lucide-react";

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  requirement: string;
  unlocked: boolean;
}

export function AchievementBadges({ exploredCount = 0, comparedCount = 0, watchlistCount = 0 }: {
  exploredCount?: number;
  comparedCount?: number;
  watchlistCount?: number;
}) {
  const badges: Badge[] = [
    { id: "first-look", name: "First Look", description: "View your first indicator", icon: <Star className="h-5 w-5" />, color: "text-saffron", requirement: "Explore 1 indicator", unlocked: exploredCount >= 1 },
    { id: "explorer", name: "Explorer", description: "View 10 indicators", icon: <Globe className="h-5 w-5" />, color: "text-emerald", requirement: "Explore 10 indicators", unlocked: exploredCount >= 10 },
    { id: "comparator", name: "Comparator", description: "Compare 2 countries", icon: <BarChart3 className="h-5 w-5" />, color: "text-blue-400", requirement: "Compare 2 countries", unlocked: comparedCount >= 2 },
    { id: "watcher", name: "Watcher", description: "Add 3 to watchlist", icon: <Target className="h-5 w-5" />, color: "text-saffron", requirement: "Watch 3 indicators", unlocked: watchlistCount >= 3 },
    { id: "power-user", name: "Power User", description: "View 50 indicators", icon: <Zap className="h-5 w-5" />, color: "text-yellow-400", requirement: "Explore 50 indicators", unlocked: exploredCount >= 50 },
    { id: "global-citizen", name: "Global Citizen", description: "Compare 5 countries", icon: <Award className="h-5 w-5" />, color: "text-emerald", requirement: "Compare 5 countries", unlocked: comparedCount >= 5 },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {badges.map((badge, i) => (
        <motion.div
          key={badge.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          className={cn(
            "glass-card rounded-xl p-4 text-center transition-all",
            badge.unlocked ? "border-saffron/20" : "opacity-40 grayscale"
          )}
        >
          <div className={cn("mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full", badge.unlocked ? "bg-saffron/15" : "bg-horizon/20", badge.color)}>
            {badge.icon}
          </div>
          <p className="text-xs font-bold text-paper">{badge.name}</p>
          <p className="mt-0.5 text-[10px] text-paper-muted/50">{badge.description}</p>
          {badge.unlocked && (
            <span className="mt-2 inline-block rounded-full bg-emerald/15 px-2 py-0.5 text-[9px] font-bold text-emerald">Unlocked</span>
          )}
        </motion.div>
      ))}
    </div>
  );
}
