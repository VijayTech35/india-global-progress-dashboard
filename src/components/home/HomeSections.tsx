"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ScrollReveal, StaggerContainer } from "@/components/shared/ScrollReveal";
import { TextReveal } from "@/components/shared/TextReveal";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import { CounterRibbon } from "@/components/shared/CounterRibbon";
import { RankDistribution } from "@/components/shared/RankDistribution";
import { QuoteCarousel } from "@/components/shared/QuoteCarousel";
import { LivePulse } from "@/components/shared/LivePulse";
import { EmailSignup } from "@/components/shared/EmailSignup";
import { WhatIfSimulator } from "@/components/shared/WhatIfSimulator";
import { AchievementBadges } from "@/components/shared/AchievementBadges";
import { TiltCard } from "@/components/shared/TiltCard";
import { ArrowRight, Globe, BarChart3, Users, Scale, Database, BarChart, Sparkles, Trophy, Zap, TrendingUp } from "lucide-react";
import { ComparisonSlider } from "@/components/shared/ComparisonSlider";

function StaggerItem({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export const heroRankItems = [
  { label: "GDP Nominal", value: 5, color: "text-saffron" },
  { label: "Innovation Index", value: 39, color: "text-emerald" },
  { label: "HDI Rank", value: 134, color: "text-saffron" },
  { label: "Gender Gap", value: 127, color: "text-signal-red" },
  { label: "Press Freedom", value: 159, color: "text-signal-red" },
  { label: "Internet Penetration", value: 68, color: "text-emerald" },
];

export function HomeHero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="max-w-xl">
      <ScrollReveal>
        {/* Badge */}
        <div className="mb-5">
          <span className="relative inline-flex items-center gap-2.5 rounded-full border border-saffron/20 bg-saffron/[0.08] px-4 py-1.5 text-xs font-semibold tracking-wide text-saffron backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-saffron opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-saffron" />
            </span>
            INDIA&apos;S GLOBAL PROGRESS DASHBOARD
          </span>
        </div>

        {/* Heading */}
        <TextReveal
          text="Where does India stand in the world?"
          as="h1"
          className="type-display gradient-text-animated"
          staggerDelay={0.04}
        />

        {/* Subheading */}
        <motion.p
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-5 max-w-lg text-base leading-relaxed text-paper-muted/80 font-body"
        >
          Explore how India ranks against the world across economy, society, governance,
          technology, education, healthcare, and more — powered by real data from 10+ global organizations.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-7 flex flex-wrap items-center gap-3"
        >
          <Link
            href="/dashboard"
            className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-saffron to-saffron/80 px-6 py-3 text-sm font-bold text-ink shadow-lg shadow-saffron/20 transition-all duration-300 hover:shadow-xl hover:shadow-saffron/30 hover:scale-[1.02] active:scale-[0.98]"
          >
            Explore Dashboard
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-white/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
          <Link
            href="/compare"
            className="inline-flex items-center gap-2 rounded-xl border border-horizon/40 bg-panel/60 px-5 py-3 text-sm font-medium text-paper backdrop-blur-sm transition-all duration-300 hover:border-horizon/60 hover:bg-panel hover:text-saffron"
          >
            Compare Countries
          </Link>
          <Link
            href="/explorer"
            className="inline-flex items-center gap-2 rounded-xl border border-horizon/40 bg-panel/60 px-5 py-3 text-sm font-medium text-paper backdrop-blur-sm transition-all duration-300 hover:border-horizon/60 hover:bg-panel hover:text-saffron"
          >
            <Sparkles className="h-4 w-4" />
            Explorer
          </Link>
        </motion.div>

        {/* Trust + data stats */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-7 flex flex-wrap items-center gap-5"
        >
          <LivePulse />
          <div className="h-4 w-px bg-horizon/30" />
          <div className="flex items-center gap-1.5 text-xs text-paper-muted/60">
            <Database className="h-3.5 w-3.5 text-saffron/50" />
            <span className="font-data font-semibold text-saffron/80"><AnimatedNumber value={60} duration={800} /></span>+
            <span className="ml-0.5">indicators</span>
          </div>
          <div className="h-4 w-px bg-horizon/30" />
          <div className="flex items-center gap-1.5 text-xs text-paper-muted/60">
            <Globe className="h-3.5 w-3.5 text-emerald/50" />
            <span className="font-data font-semibold text-emerald/80"><AnimatedNumber value={30} duration={800} /></span>+
            <span className="ml-0.5">countries</span>
          </div>
          <div className="h-4 w-px bg-horizon/30" />
          <div className="flex items-center gap-1.5 text-xs text-paper-muted/60">
            <BarChart className="h-3.5 w-3.5 text-saffron/50" />
            <span className="font-data font-semibold text-saffron/80"><AnimatedNumber value={10} duration={800} /></span>+
            <span className="ml-0.5">sources</span>
          </div>
        </motion.div>
      </ScrollReveal>
    </div>
  );
}

export function HomeRankDistribution() {
  const allRanks = [5, 134, 39, 127, 159, 68, 139, 141, 42, 85, 23, 105, 172, 92, 118, 56, 78, 155, 33, 47];
  return (
    <ScrollReveal>
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="h-4 w-4 text-saffron/60" />
          <h3 className="type-label text-paper-muted">India&apos;s Rank Distribution</h3>
        </div>
        <RankDistribution ranks={allRanks} />
      </div>
    </ScrollReveal>
  );
}

export function HomeComparisonSection() {
  return (
    <ScrollReveal>
      <div className="space-y-4">
        <ComparisonSlider
          leftLabel="India"
          rightLabel="China"
          leftValue="#134"
          rightValue="#75"
        />
        <ComparisonSlider
          leftLabel="India"
          rightLabel="USA"
          leftValue="#5 GDP"
          rightValue="#1 GDP"
        />
      </div>
    </ScrollReveal>
  );
}

export function HomeQuotes() {
  return (
    <ScrollReveal>
      <QuoteCarousel />
    </ScrollReveal>
  );
}

export function HomeExtraFeatures() {
  return (
    <StaggerContainer className="grid gap-6 lg:grid-cols-2">
      <WhatIfSimulator avgRank={85} totalIndicators={60} />
      <EmailSignup />
    </StaggerContainer>
  );
}

export function HomeBadges() {
  return (
    <ScrollReveal>
      <AchievementBadges exploredCount={5} comparedCount={3} watchlistCount={2} />
    </ScrollReveal>
  );
}

export function HomeFeatureCards() {
  const features = [
    { icon: <BarChart3 className="h-6 w-6 text-saffron" />, title: "60+ Indicators", desc: "Economy, health, education, governance and more", href: "/dashboard" },
    { icon: <Globe className="h-6 w-6 text-emerald" />, title: "30+ Countries", desc: "Compare India against global peers", href: "/compare" },
    { icon: <TrendingUp className="h-6 w-6 text-saffron" />, title: "Trend Alerts", desc: "Track rank changes year-over-year", href: "/trends" },
    { icon: <Trophy className="h-6 w-6 text-emerald" />, title: "Presets", desc: "BRICS vs G7, Nordic Model, and more", href: "/compare-presets" },
    { icon: <Zap className="h-6 w-6 text-saffron" />, title: "AI Simulator", desc: "Forecast India's future rankings by 2035", href: "/simulator" },
    { icon: <Users className="h-6 w-6 text-emerald" />, title: "Explorer", desc: "Sort, filter, and discover all data", href: "/explorer" },
  ];

  return (
    <StaggerContainer className="grid grid-cols-2 gap-4 sm:grid-cols-3">
      {features.map((f) => (
        <StaggerItem key={f.title}>
          <TiltCard className="h-full">
            <Link href={f.href} className="glass-card glass-card-hover block rounded-xl p-5 h-full">
              <div className="mb-3">{f.icon}</div>
              <h3 className="text-sm font-bold text-paper">{f.title}</h3>
              <p className="mt-1 text-xs text-paper-muted/60">{f.desc}</p>
            </Link>
          </TiltCard>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
