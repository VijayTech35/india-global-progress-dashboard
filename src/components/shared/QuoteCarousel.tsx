"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Quote {
  text: string;
  author: string;
  source: string;
  orgColor: string;
}

const quotes: Quote[] = [
  { text: "India's HDI rank improved from 135 to 134 — incremental but persistent progress.", author: "UNDP", source: "Human Development Report 2024", orgColor: "text-saffron" },
  { text: "India added 400M+ internet users in 5 years — the fastest digital adoption in history.", author: "TRAI", source: "Indian Telecom Performance Report", orgColor: "text-emerald" },
  { text: "India's GDP growth at 7.2% leads major economies, positioning it as the world's fastest-growing large economy.", author: "IMF", source: "World Economic Outlook", orgColor: "text-saffron" },
  { text: "Renewable energy capacity in India grew 15% YoY, reaching 180 GW installed.", author: "IEA", source: "Renewables 2024", orgColor: "text-emerald" },
  { text: "India's Gender Gap Index rank at #127 reflects both progress and persistent challenges in women's empowerment.", author: "WEF", source: "Global Gender Gap Report", orgColor: "text-saffron" },
  { text: "With 1.4B people, India accounts for 18% of humanity — its progress shapes the world.", author: "UN", source: "World Population Prospects", orgColor: "text-emerald" },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -60 : 60, opacity: 0 }),
};

export function QuoteCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const goTo = useCallback((idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  }, [current]);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((p) => (p + 1) % quotes.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((p) => (p - 1 + quotes.length) % quotes.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [isPaused, next]);

  return (
    <div
      className="relative rounded-2xl glass-card overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top accent line */}
      <div className="h-0.5 w-full meridian-gradient" />

      <div className="px-6 pt-5 pb-4 md:px-10 md:pt-7 md:pb-5">
        {/* Header */}
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-saffron/10">
              <Quote className="h-4 w-4 text-saffron" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-bold text-paper">Global Insights</h3>
              <p className="text-[11px] text-paper-muted/50">From leading organizations</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={prev}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-horizon/30 text-paper-muted transition-all hover:border-saffron/40 hover:text-saffron"
              aria-label="Previous quote"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={next}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-horizon/30 text-paper-muted transition-all hover:border-saffron/40 hover:text-saffron"
              aria-label="Next quote"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Quote */}
        <div className="relative min-h-[120px]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.blockquote
              key={current}
              custom={direction}
              variants={prefersReducedMotion ? undefined : slideVariants}
              initial={prefersReducedMotion ? undefined : "enter"}
              animate="center"
              exit={prefersReducedMotion ? undefined : "exit"}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="absolute inset-0"
            >
              {/* Big quote mark */}
              <span className="absolute -top-1 -left-1 text-5xl leading-none text-saffron/15 font-heading select-none">&ldquo;</span>

              <p className="relative pl-4 text-base leading-relaxed text-paper font-body md:text-lg">
                {quotes[current].text}
              </p>

              <footer className="mt-4 flex items-center gap-3 pl-4">
                <span className="h-px w-8 bg-gradient-to-r from-saffron/50 to-transparent" />
                <div className="flex items-center gap-2">
                  <span className={cn("text-sm font-bold font-heading", quotes[current].orgColor)}>
                    {quotes[current].author}
                  </span>
                  <span className="text-[11px] text-paper-muted/40">|</span>
                  <span className="text-[11px] text-paper-muted/50">
                    {quotes[current].source}
                  </span>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Progress bar */}
        <div className="mt-4 flex items-center gap-2">
          <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-horizon/20">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full bg-saffron"
              initial={false}
              animate={{ width: `${((current + 1) / quotes.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
          <span className="font-data text-[10px] text-paper-muted/40">
            {current + 1}/{quotes.length}
          </span>
        </div>

        {/* Dots */}
        <div className="mt-3 flex justify-center gap-1.5">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Go to quote ${i + 1}`}
              className={cn(
                "rounded-full transition-all duration-300",
                i === current
                  ? "h-2 w-2 bg-saffron shadow-sm shadow-saffron/30"
                  : "h-1.5 w-1.5 bg-horizon/30 hover:bg-horizon/50"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
