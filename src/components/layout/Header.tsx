"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, X, Search, Star } from "lucide-react";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { NotificationBell } from "@/components/shared/NotificationBell";
import { useWatchlist } from "@/lib/hooks/useWatchlist";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/compare", label: "Compare" },
  { href: "/map", label: "Map" },
  { href: "/simulator", label: "Simulator" },
  { href: "/report-generator", label: "Reports" },
  { href: "/explorer", label: "Explorer" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { count: watchlistCount } = useWatchlist();

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);

      if (currentY > 80) {
        setHidden(currentY > lastScrollY && currentY > 200);
      } else {
        setHidden(false);
      }
      setLastScrollY(currentY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      const isInput = tag === "INPUT" || tag === "TEXTAREA" || (e.target as HTMLElement)?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        router.push("/search");
      }

      if (e.key === "/" && !isInput && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        router.push("/search");
      }
    },
    [router]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const mobileMenuVariants = prefersReducedMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        hidden: { height: 0, opacity: 0 },
        visible: {
          height: "auto" as const,
          opacity: 1,
          transition: { height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }, opacity: { duration: 0.2 } },
        },
        exit: {
          height: 0,
          opacity: 0,
          transition: { height: { duration: 0.2, ease: [0.4, 0, 1, 1] as [number, number, number, number] }, opacity: { duration: 0.1 } },
        },
      };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-out",
        scrolled
          ? "border-horizon/50 bg-ink/85 backdrop-blur-2xl shadow-lg shadow-ink/40"
          : "border-transparent bg-ink/40 backdrop-blur-md",
        hidden && !mobileOpen ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl overflow-hidden">
            <div className="absolute inset-0 meridian-gradient opacity-90" />
            <svg viewBox="0 0 40 40" className="relative h-7 w-7" fill="none" aria-hidden="true">
              {/* Outer ring */}
              <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="1.8" className="text-ink" />
              {/* Inner hub ring */}
              <circle cx="20" cy="20" r="4" stroke="currentColor" strokeWidth="1.6" className="text-ink" />
              {/* Hub dot */}
              <circle cx="20" cy="20" r="1.5" fill="currentColor" className="text-ink" />
              {/* 24 spokes - thicker */}
              {Array.from({ length: 24 }).map((_, i) => {
                const angle = (i * 15 * Math.PI) / 180;
                const x1 = 20 + Math.cos(angle) * 4;
                const y1 = 20 + Math.sin(angle) * 4;
                const x2 = 20 + Math.cos(angle) * 17;
                const y2 = 20 + Math.sin(angle) * 17;
                return (
                  <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" className="text-ink" />
                );
              })}
              {/* Rim dots - bigger */}
              {Array.from({ length: 24 }).map((_, i) => {
                const angle = (i * 15 * Math.PI) / 180;
                const cx = 20 + Math.cos(angle) * 17;
                const cy = 20 + Math.sin(angle) * 17;
                return <circle key={`d${i}`} cx={cx} cy={cy} r="0.9" fill="currentColor" className="text-ink" />;
              })}
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-base font-bold leading-tight text-paper transition-colors group-hover:text-saffron">
              Bharat Meridian
            </span>
            <span className="text-[10px] leading-tight text-paper-muted/50">
              India&apos;s Global Dashboard
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "text-saffron"
                    : "text-paper-muted hover:text-paper"
                )}
              >
                {item.label}
                {/* Active indicator */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-1 -bottom-0.5 h-0.5 rounded-full meridian-gradient"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {/* Hover underline */}
                {!isActive && (
                  <span className="absolute inset-x-2 -bottom-0.5 h-0.5 scale-x-0 rounded-full bg-paper/20 transition-transform duration-200 group-hover:scale-x-100" />
                )}
              </Link>
            );
          })}

          {/* Search with Cmd+K hint */}
          <Link
            href="/search"
            className={cn(
              "ml-2 flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm transition-all duration-200",
              pathname === "/search"
                ? "bg-saffron/15 text-saffron"
                : "text-paper-muted hover:bg-horizon/40 hover:text-paper"
            )}
            aria-label="Search"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden lg:inline-flex h-5 items-center gap-0.5 rounded border border-horizon/60 bg-horizon/30 px-1.5 text-[10px] font-data text-paper-muted/50">
              /
            </kbd>
          </Link>

          {/* Watchlist bell */}
          <Link
            href="/watchlist"
            className={cn(
              "relative ml-1 flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-200",
              pathname === "/watchlist"
                ? "text-saffron bg-saffron/10"
                : "text-paper-muted hover:bg-horizon/30 hover:text-paper"
            )}
            aria-label="Watchlist"
          >
            <Star className="h-4 w-4" />
            {watchlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-saffron px-1 text-[10px] font-bold text-ink">
                {watchlistCount}
              </span>
            )}
          </Link>

          {/* Notification bell */}
          <NotificationBell />

          {/* Theme toggle */}
          <ThemeToggle className="ml-1" />
        </nav>

        {/* Mobile hamburger */}
        <button
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-paper-muted transition-colors hover:bg-horizon/30 hover:text-paper md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <AnimatePresence mode="wait" initial={false}>
            {mobileOpen ? (
              <motion.div
                key="close"
                initial={prefersReducedMotion ? undefined : { rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <X className="h-5 w-5" />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={prefersReducedMotion ? undefined : { rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={prefersReducedMotion ? undefined : { rotate: -90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <Menu className="h-5 w-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            key="mobile-menu"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden border-t border-horizon/40 bg-panel/95 backdrop-blur-2xl md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="space-y-1 px-4 py-4">
              {navItems.map((item, i) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: prefersReducedMotion ? 0 : i * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-center rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200",
                        isActive
                          ? "bg-saffron/10 text-saffron shadow-sm shadow-saffron/5"
                          : "text-paper-muted hover:bg-horizon/30 hover:text-paper"
                      )}
                    >
                      {isActive && (
                        <span className="mr-3 h-1.5 w-1.5 rounded-full bg-saffron" />
                      )}
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : navItems.length * 0.05, duration: 0.3 }}
              >
                <Link
                  href="/search"
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-paper-muted hover:bg-horizon/30 hover:text-paper"
                >
                  <Search className="h-4 w-4" />
                  Search
                  <kbd className="ml-auto flex h-5 items-center gap-0.5 rounded border border-horizon/60 bg-horizon/30 px-1.5 text-[10px] font-data text-paper-muted/50">
                    /
                  </kbd>
                </Link>
              </motion.div>
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : (navItems.length + 1) * 0.05, duration: 0.3 }}
              >
                <Link
                  href="/watchlist"
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium",
                    pathname === "/watchlist"
                      ? "bg-saffron/10 text-saffron"
                      : "text-paper-muted hover:bg-horizon/30 hover:text-paper"
                  )}
                >
                  <Star className="h-4 w-4" />
                  Watchlist
                  {watchlistCount > 0 && (
                    <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-saffron px-1.5 text-[10px] font-bold text-ink">
                      {watchlistCount}
                    </span>
                  )}
                </Link>
              </motion.div>
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : (navItems.length + 2) * 0.05, duration: 0.3 }}
                className="px-4 py-2"
              >
                <NotificationBell />
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
