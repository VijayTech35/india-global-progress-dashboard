"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeroStatsProps {
  rank: number;
  score: number;
  indicatorName: string;
  category: string;
}

const WORLD_MAP_PATH =
  "M 80 42 Q 85 38 92 40 L 98 36 Q 104 34 110 36 L 116 38 Q 120 42 125 40 L 132 38 Q 140 36 145 38 L 150 42 Q 155 46 152 50 L 148 54 Q 142 58 136 56 L 130 52 Q 124 48 118 50 L 112 54 Q 106 58 100 56 L 94 52 Q 86 48 80 42 Z M 155 32 Q 162 28 170 30 L 178 34 Q 184 38 190 36 L 196 32 Q 202 28 208 30 L 214 34 Q 220 38 226 36 L 230 32 Q 236 28 240 32 L 244 38 Q 248 44 244 50 L 238 54 Q 232 58 226 56 L 220 52 Q 214 48 208 50 L 202 54 Q 196 58 190 56 L 184 52 Q 178 48 172 50 L 166 54 Q 160 58 156 54 L 154 48 Q 152 38 155 32 Z M 60 56 Q 66 52 72 54 L 78 58 Q 84 62 90 60 L 96 56 Q 102 52 108 54 L 112 58 Q 116 62 112 66 L 106 70 Q 100 74 94 72 L 88 68 Q 82 64 76 66 L 70 70 Q 64 74 60 70 L 58 64 Q 56 60 60 56 Z M 200 58 Q 206 54 212 56 L 218 60 Q 224 64 230 62 L 236 58 Q 242 54 248 56 L 252 60 Q 256 64 252 68 L 246 72 Q 240 76 234 74 L 228 70 Q 222 66 216 68 L 210 72 Q 204 76 200 72 L 198 66 Q 196 60 200 58 Z";

export function HeroStats({
  rank,
  score,
  indicatorName,
  category,
}: HeroStatsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative w-full overflow-hidden rounded-2xl border border-horizon/40 bg-panel">
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <svg
          viewBox="0 0 320 100"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <path d={WORLD_MAP_PATH} fill="none" stroke="currentColor" strokeWidth="0.5" className="text-paper" />
        </svg>
      </div>

      <div className="relative px-8 py-14 md:px-14 md:py-20">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="mb-3 inline-block rounded-full bg-horizon/60 px-3 py-1 text-xs font-medium text-paper-muted">
            {category}
          </span>

          <h1 className="max-w-3xl text-2xl font-medium leading-snug tracking-tight text-paper-muted md:text-4xl">
            India ranks{" "}
            <span className="font-heading font-bold text-saffron">
              #{rank}
            </span>{" "}
            globally on{" "}
            <span className="font-heading font-bold text-paper">
              {indicatorName}
            </span>
          </h1>

          <div className="mt-6 flex items-center gap-4">
            <span className="font-data text-lg text-paper-muted">
              Score:{" "}
              <span className="font-semibold text-emerald">{score}</span>
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-8 h-1 origin-left rounded-full meridian-gradient"
        />
      </div>
    </section>
  );
}
