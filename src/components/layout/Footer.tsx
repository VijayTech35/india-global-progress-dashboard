"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Globe, BarChart3, ArrowUp, Database, Heart, ChevronDown,
  TrendingUp, Sparkles, ArrowRight, Keyboard, ExternalLink,
  Search, Map, LineChart, Star,
} from "lucide-react";

const linkGroups = [
  {
    title: "Explore",
    color: "saffron",
    links: [
      { label: "Dashboard", href: "/dashboard", icon: BarChart3 },
      { label: "Compare", href: "/compare", icon: Globe },
      { label: "Map", href: "/map", icon: Map },
      { label: "Explorer", href: "/explorer", icon: Search },
    ],
  },
  {
    title: "Analyze",
    color: "emerald",
    links: [
      { label: "Trends", href: "/trends", icon: TrendingUp },
      { label: "Simulator", href: "/simulator", icon: Sparkles },
      { label: "Presets", href: "/compare-presets", icon: Sparkles },
      { label: "Watchlist", href: "/watchlist", icon: Star },
      { label: "Regions", href: "/regions", icon: Globe },
    ],
  },
  {
    title: "Learn",
    color: "saffron",
    links: [
      { label: "Report Generator", href: "/report-generator", icon: null },
      { label: "Methodology", href: "/methodology", icon: null },
      { label: "API Docs", href: "/api-docs", icon: null },
      { label: "Data Health", href: "/data-status", icon: null },
      { label: "Search", href: "/search", icon: Search },
    ],
  },
];

const featuredIndicators = [
  { label: "HDI Rank", slug: "hdi", rank: "#134" },
  { label: "GDP per Capita", slug: "gdp-per-capita", rank: "#141" },
  { label: "Life Expectancy", slug: "life-expectancy", rank: "#139" },
  { label: "Internet Users", slug: "internet-users", rank: "#68" },
  { label: "Literacy Rate", slug: "literacy-rate", rank: "#122" },
];

const dataSources = [
  { name: "UNDP", color: "bg-saffron" },
  { name: "World Bank", color: "bg-emerald" },
  { name: "IMF", color: "bg-saffron" },
  { name: "WHO", color: "bg-emerald" },
  { name: "UNESCO", color: "bg-saffron" },
  { name: "ILO", color: "bg-emerald" },
  { name: "OECD", color: "bg-saffron" },
  { name: "WEF", color: "bg-emerald" },
];

function AnimatedCounter({ target, label, icon: Icon }: { target: number; label: string; icon: React.ComponentType<{ className?: string }> }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-1.5">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-horizon/20 border border-horizon/10">
        <Icon className="h-4 w-4 text-saffron/70" />
      </div>
      <span className="font-data text-xl font-bold text-paper">{count}+</span>
      <span className="text-[11px] text-paper-muted/50">{label}</span>
    </div>
  );
}

function InteractiveGlobe() {
  return (
    <div className="relative h-24 w-24 mx-auto">
      {/* Rotating rings */}
      <div className="absolute inset-0 rounded-full border border-horizon/15 animate-[spin_20s_linear_infinite]" />
      <div className="absolute inset-2 rounded-full border border-saffron/10 animate-[spin_15s_linear_infinite_reverse]" />
      <div className="absolute inset-4 rounded-full border border-emerald/10 animate-[spin_25s_linear_infinite]" />
      {/* Center glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-8 w-8 rounded-full bg-saffron/10 blur-md" />
        <Globe className="absolute h-5 w-5 text-saffron/40" />
      </div>
      {/* Orbit dots */}
      <div className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-saffron/40 animate-[spin_20s_linear_infinite]" />
      <div className="absolute bottom-2 right-2 h-1 w-1 rounded-full bg-emerald/40 animate-[spin_15s_linear_infinite_reverse]" />
    </div>
  );
}

function FooterLinkGroup({ group, index }: { group: typeof linkGroups[0]; index: number }) {
  const [open, setOpen] = useState(true);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => setMounted(true), []);

  return (
    <motion.div
      initial={!mounted || prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="mb-2.5 flex w-full items-center justify-between lg:pointer-events-none"
      >
        <h4 className={cn(
          "font-heading text-[11px] font-bold uppercase tracking-wider",
          group.color === "saffron" ? "text-saffron/80" : "text-emerald/80"
        )}>
          {group.title}
        </h4>
        <ChevronDown className={cn(
          "h-3 text-paper-muted/30 transition-transform duration-200 lg:hidden",
          open && "rotate-180"
        )} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-1 overflow-hidden"
          >
            {group.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] text-paper-muted/60 transition-all duration-200 hover:bg-horizon/15 hover:text-paper"
                >
                  {link.icon && <link.icon className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 text-saffron/50" />}
                  <span>{link.label}</span>
                  <ArrowRight className="ml-auto h-3 w-0 opacity-0 transition-all duration-200 group-hover:w-3 group-hover:opacity-100 text-saffron/40" />
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function KeyboardHint() {
  const shortcuts = [
    { keys: ["/"], desc: "Search" },
    { keys: ["?"], desc: "Shortcuts" },
    { keys: ["g", "d"], desc: "Dashboard" },
  ];
  return (
    <div className="rounded-xl border border-horizon/15 bg-horizon/5 p-3">
      <div className="flex items-center gap-1.5 mb-2">
        <Keyboard className="h-3 w-3 text-saffron/50" />
        <span className="text-[10px] font-medium text-paper-muted/40 uppercase tracking-wider">Shortcuts</span>
      </div>
      <div className="space-y-1.5">
        {shortcuts.map((s) => (
          <div key={s.desc} className="flex items-center justify-between">
            <div className="flex gap-0.5">
              {s.keys.map((k) => (
                <kbd key={k} className="flex h-5 min-w-[18px] items-center justify-center rounded border border-horizon/30 bg-horizon/15 px-1 text-[9px] font-data text-paper-muted/40">
                  {k}
                </kbd>
              ))}
            </div>
            <span className="text-[10px] text-paper-muted/30">{s.desc}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DataSources() {
  return (
    <div className="relative overflow-hidden py-3">
      <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-panel to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-panel to-transparent z-10" />
      <div className="flex gap-3 animate-[ticker_30s_linear_infinite] whitespace-nowrap will-change-transform">
        {[...dataSources, ...dataSources].map((src, i) => (
          <span
            key={`${src.name}-${i}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-horizon/15 bg-horizon/5 px-2.5 py-1 text-[10px] text-paper-muted/40 transition-colors hover:border-horizon/30 hover:text-paper-muted/60"
          >
            <span className={cn("h-1 w-1 rounded-full", src.color, "opacity-40")} />
            {src.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          transition={{ duration: 0.2 }}
          onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" })}
          className="fixed bottom-6 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-xl border border-horizon/40 bg-panel/90 text-paper-muted backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-saffron/50 hover:text-saffron hover:shadow-lg hover:shadow-saffron/10"
          aria-label="Back to top"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <footer className="mt-auto relative">
        {/* Wave separator */}
        <div className="relative w-full h-12 overflow-hidden">
          <svg viewBox="0 0 1440 48" fill="none" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
            <path d="M0 48L60 42.7C120 37 240 27 360 24C480 21 600 27 720 30C840 33 960 33 1080 29.3C1200 26 1320 18 1380 14L1440 10V48H0Z" fill="var(--panel)" />
            <path d="M0 48L60 42.7C120 37 240 27 360 24C480 21 600 27 720 30C840 33 960 33 1080 29.3C1200 26 1320 18 1380 14L1440 10" stroke="url(#wg)" strokeWidth="1.5" fill="none" />
            <defs>
              <linearGradient id="wg" x1="0" y1="0" x2="1440" y2="0">
                <stop stopColor="#E8973B" stopOpacity="0" />
                <stop offset="0.3" stopColor="#E8973B" stopOpacity="0.5" />
                <stop offset="0.5" stopColor="#2FA88A" stopOpacity="0.7" />
                <stop offset="0.7" stopColor="#E8973B" stopOpacity="0.5" />
                <stop stopColor="#2FA88A" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="relative bg-panel">
          {/* Ambient glow */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-1/3 h-48 w-48 rounded-full bg-saffron/[0.02] blur-[60px]" />
            <div className="absolute bottom-0 right-1/3 h-48 w-48 rounded-full bg-emerald/[0.02] blur-[60px]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-6 pt-8 pb-6">
            {/* Row 1: Brand + Globe + Stats */}
            <div className="grid items-center gap-6 lg:grid-cols-12">
              {/* Brand */}
              <div className="lg:col-span-4">
                <Link href="/" className="group inline-flex items-center gap-2.5">
                  <div className="relative flex h-10 w-10 items-center justify-center rounded-xl overflow-hidden">
                    <div className="absolute inset-0 meridian-gradient opacity-90" />
                    <svg viewBox="0 0 40 40" className="relative h-7 w-7" fill="none" aria-hidden="true">
                      <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.8" className="text-ink" />
                      <circle cx="20" cy="20" r="4" stroke="currentColor" strokeWidth="1.6" className="text-ink" />
                      <circle cx="20" cy="20" r="1.5" fill="currentColor" className="text-ink" />
                      {Array.from({ length: 24 }).map((_, i) => {
                        const angle = (i * 15 * Math.PI) / 180;
                        const x1 = 20 + Math.cos(angle) * 4;
                        const y1 = 20 + Math.sin(angle) * 4;
                        const x2 = 20 + Math.cos(angle) * 17;
                        const y2 = 20 + Math.sin(angle) * 17;
                        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" className="text-ink" />;
                      })}
                      {Array.from({ length: 24 }).map((_, i) => {
                        const angle = (i * 15 * Math.PI) / 180;
                        const cx = 20 + Math.cos(angle) * 17;
                        const cy = 20 + Math.sin(angle) * 17;
                        return <circle key={`d${i}`} cx={cx} cy={cy} r="0.9" fill="currentColor" className="text-ink" />;
                      })}
                    </svg>
                  </div>
                  <div>
                    <span className="font-heading text-base font-bold text-paper transition-colors group-hover:text-saffron">
                      Bharat Meridian
                    </span>
                    <p className="text-[10px] text-paper-muted/40 leading-tight">India&apos;s Global Dashboard</p>
                  </div>
                </Link>
                <p className="mt-3 max-w-xs text-xs leading-relaxed text-paper-muted/50">
                  60+ indicators from 10+ organizations. One destination for India&apos;s global progress data.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald" />
                  </span>
                  <span className="text-[10px] text-emerald/70">Live 2025</span>
                </div>
              </div>

              {/* Globe */}
              <div className="hidden lg:flex lg:col-span-2 lg:justify-center">
                <InteractiveGlobe />
              </div>

              {/* Animated stats */}
              <div className="lg:col-span-6">
                <div className="grid grid-cols-4 gap-4">
                  <AnimatedCounter target={60} label="Indicators" icon={BarChart3} />
                  <AnimatedCounter target={30} label="Countries" icon={Globe} />
                  <AnimatedCounter target={10} label="Sources" icon={Database} />
                  <AnimatedCounter target={10} label="Categories" icon={LineChart} />
                </div>
              </div>
            </div>

            {/* Data sources ticker */}
            <div className="mt-6">
              <DataSources />
            </div>

            {/* Row 2: Links grid + Featured + Email + Shortcuts */}
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              {/* Link groups — 3 cols */}
              <div className="lg:col-span-5 grid grid-cols-3 gap-4 lg:gap-6">
                {linkGroups.map((group, i) => (
                  <FooterLinkGroup key={group.title} group={group} index={i} />
                ))}
              </div>

              {/* Featured indicators — 3 cols */}
              <div className="lg:col-span-3">
                <h4 className="mb-2.5 font-heading text-[11px] font-bold uppercase tracking-wider text-emerald/80">
                  Featured
                </h4>
                <div className="space-y-1">
                  {featuredIndicators.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={`/indicators/${ind.slug}`}
                      className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-[13px] text-paper-muted/60 transition-all duration-200 hover:bg-horizon/15 hover:text-paper"
                    >
                      <span>{ind.label}</span>
                      <span className="font-data text-[10px] text-saffron/40 group-hover:text-saffron/70 transition-colors">
                        {ind.rank}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Email signup — 3 cols */}
              <div className="lg:col-span-2">
                <h4 className="mb-2.5 font-heading text-[11px] font-bold uppercase tracking-wider text-saffron/80">
                  Stay Updated
                </h4>
                <FooterEmailInline />
              </div>

              {/* Keyboard shortcuts — 1 col */}
              <div className="lg:col-span-2">
                <KeyboardHint />
              </div>
            </div>

            {/* Bottom bar */}
            <div className="mt-6 border-t border-horizon/15 pt-4">
              <div className="flex flex-col items-center justify-between gap-2 md:flex-row">
                <div className="flex items-center gap-3">
                  <p className="text-[10px] text-paper-muted/30">
                    &copy; {currentYear} Bharat Meridian
                  </p>
                  <span className="text-paper-muted/15">|</span>
                  <p className="flex items-center gap-1 text-[10px] text-paper-muted/30">
                    Built with <Heart className="h-2.5 w-2.5 text-signal-red/50" /> for India
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    <span className="inline-block h-0.5 w-3 rounded-full bg-saffron/30" />
                    <span className="inline-block h-0.5 w-3 rounded-full bg-white/30" />
                    <span className="inline-block h-0.5 w-3 rounded-full bg-emerald/30" />
                  </div>
                  <span className="text-[10px] text-paper-muted/25">Made in India</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <BackToTop />
    </>
  );
}

function FooterEmailInline() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex items-center gap-1.5 rounded-lg bg-emerald/10 px-3 py-2">
        <span className="text-[11px] text-emerald">Subscribed!</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
        className="w-full rounded-lg border border-horizon/20 bg-horizon/5 px-3 py-1.5 text-[11px] text-paper placeholder:text-paper-muted/30 focus:border-saffron/30 focus:outline-none transition-colors"
        required
      />
      <button
        type="submit"
        className="w-full rounded-lg bg-saffron/10 px-3 py-1.5 text-[11px] font-medium text-saffron transition-all hover:bg-saffron/20"
      >
        Subscribe
      </button>
    </form>
  );
}
