import { Suspense } from "react";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { CategoryCard } from "@/components/dashboard/CategoryCard";
import { HeroGlobe } from "@/components/illustrations/HeroGlobe";
import { DataIllustration } from "@/components/illustrations/EmptyStates";
import { ScrollReveal, StaggerContainer } from "@/components/shared/ScrollReveal";
import { SpotlightCard } from "@/components/shared/SpotlightCard";
import { SectionDivider } from "@/components/shared/SectionDivider";
import { AnimatedNumber } from "@/components/shared/AnimatedNumber";
import {
  HomeHero,
  HomeRankDistribution,
  HomeComparisonSection,
  HomeQuotes,
  HomeExtraFeatures,
  HomeBadges,
  HomeFeatureCards,
  heroRankItems,
} from "@/components/home/HomeSections";
import { CounterRibbon } from "@/components/shared/CounterRibbon";
import { ArrowRight, Globe, BarChart3, Users, Scale, Database, BarChart } from "lucide-react";

export const dynamic = "force-dynamic";

function SkeletonCategoryGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="rounded-xl border border-horizon/40 bg-panel p-6" style={{ animationDelay: `${i * 80}ms` }}>
          <div className="flex items-start justify-between">
            <div className="h-10 w-10 rounded-lg shimmer-premium" style={{ animationDelay: `${i * 80}ms` }} />
            <div className="h-4 w-8 rounded shimmer-premium" style={{ animationDelay: `${i * 80 + 40}ms` }} />
          </div>
          <div className="mt-4 h-5 w-3/4 rounded shimmer-premium" style={{ animationDelay: `${i * 80 + 60}ms` }} />
          <div className="mt-2 h-4 w-full rounded shimmer-premium" style={{ animationDelay: `${i * 80 + 80}ms` }} />
          <div className="mt-5 border-t border-horizon/40 pt-4">
            <div className="h-8 w-16 rounded shimmer-premium" style={{ animationDelay: `${i * 80 + 100}ms` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

async function fetchCategories() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        indicators: {
          include: {
            values: {
              where: { country: { code: "IN" } },
              orderBy: { year: "desc" },
              take: 1,
            },
          },
        },
      },
      orderBy: { name: "asc" },
    });

    return categories.map((cat) => {
      const ranks = cat.indicators
        .flatMap((ind) => ind.values.map((v) => v.rank).filter((r): r is number => r !== null));
      const avgRank = ranks.length > 0 ? Math.round(ranks.reduce((a, b) => a + b, 0) / ranks.length) : 0;
      return {
        name: cat.name,
        slug: cat.slug,
        icon: cat.icon ?? "globe",
        description: cat.description ?? "",
        avgRank,
        indicatorCount: cat.indicators.length,
        trend: "flat" as const,
      };
    });
  } catch {
    return [];
  }
}

function QuickStatCard({
  label,
  rank,
  icon,
  color,
}: {
  label: string;
  rank: number;
  icon: React.ReactNode;
  color?: string;
}) {
  return (
    <SpotlightCard
      className="group glass-card relative overflow-hidden rounded-xl px-5 py-4"
      glowColor="rgba(232, 151, 59, 0.1)"
    >
      <div className="relative z-10 flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-horizon/60 transition-all duration-300 group-hover:bg-saffron/10 group-hover:scale-110">
          {icon}
        </div>
        <div>
          <span className={`type-number-xl ${color ?? "text-saffron"} glow-text-saffron`}>
            <AnimatedNumber value={rank} prefix="#" duration={1200} />
          </span>
          <p className="mt-0.5 text-xs text-paper-muted">{label}</p>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-0.5 meridian-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-60" />
    </SpotlightCard>
  );
}

async function CategoriesSection() {
  const categories = await fetchCategories();

  return (
    <StaggerContainer className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {categories.map((cat) => (
        <CategoryCard key={cat.slug} {...cat} />
      ))}
    </StaggerContainer>
  );
}

export default function HomePage() {
  return (
    <>
      <main className="flex-1 relative z-10">
        {/* Hero Section: text + globe side by side */}
        <section className="relative overflow-hidden">
          {/* Background gradient mesh */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-saffron/[0.04] blur-[120px]" />
            <div className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-emerald/[0.03] blur-[100px]" />
          </div>

          <div className="relative mx-auto max-w-7xl px-6 pt-10 pb-2 md:pt-16 md:pb-4">
            <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <HomeHero />
              <div className="relative flex justify-center lg:justify-end">
                <ScrollReveal direction="right">
                  <HeroGlobe />
                </ScrollReveal>
              </div>
            </div>
          </div>

          {/* Counter ribbon */}
          <div className="mx-auto max-w-7xl px-6 pb-4">
            <CounterRibbon items={heroRankItems} />
          </div>
        </section>

        <SectionDivider />

        {/* Rank Distribution + Quick Stats */}
        <section className="mx-auto max-w-7xl px-6 py-6">
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <HomeRankDistribution />
            </div>
            <div className="lg:col-span-2">
              <StaggerContainer className="grid grid-cols-2 gap-3">
                <QuickStatCard label="GDP (Nominal)" rank={5} icon={<BarChart3 className="h-5 w-5 text-saffron" />} />
                <QuickStatCard label="Human Development" rank={134} icon={<Users className="h-5 w-5 text-saffron" />} />
                <QuickStatCard label="Innovation" rank={39} icon={<Globe className="h-5 w-5 text-saffron" />} />
                <QuickStatCard label="Gender Gap" rank={127} icon={<Scale className="h-5 w-5 text-saffron" />} />
              </StaggerContainer>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* Feature Cards */}
        <section className="mx-auto max-w-7xl px-6 py-6">
          <ScrollReveal>
            <h2 className="type-section text-paper mb-4">Everything You Need</h2>
          </ScrollReveal>
          <HomeFeatureCards />
        </section>

        <SectionDivider flip />

        {/* Categories */}
        <section className="mx-auto max-w-7xl px-6 py-8">
          <ScrollReveal>
            <div className="mb-6 flex items-end justify-between">
              <div>
                <h2 className="type-section text-paper">
                  Explore by Category
                </h2>
                <p className="mt-3 text-sm text-paper-muted">
                  10 thematic areas covering India&apos;s global positioning
                </p>
              </div>
              <Link
                href="/dashboard"
                className="hidden items-center gap-1.5 text-sm font-medium text-saffron transition-colors hover:text-saffron/80 md:inline-flex"
              >
                View all
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <Suspense fallback={<SkeletonCategoryGrid />}>
            <CategoriesSection />
          </Suspense>
        </section>

        <SectionDivider />

        {/* Comparison Sliders + Badges */}
        <section className="mx-auto max-w-7xl px-6 py-6">
          <ScrollReveal>
            <h2 className="type-section text-paper mb-4">See How India Compares</h2>
          </ScrollReveal>
          <div className="grid gap-6 lg:grid-cols-2">
            <HomeComparisonSection />
            <HomeBadges />
          </div>
        </section>

        <SectionDivider flip />

        {/* Quotes Carousel */}
        <section className="mx-auto max-w-7xl px-6 py-6">
          <HomeQuotes />
        </section>

        <SectionDivider />

        {/* What-If + Email Signup */}
        <section className="mx-auto max-w-7xl px-6 py-6">
          <HomeExtraFeatures />
        </section>

        <SectionDivider flip />

        {/* CTA Section with Data Illustration */}
        <section className="mx-auto max-w-7xl px-6 py-8">
          <ScrollReveal>
            <SpotlightCard
              className="relative overflow-hidden glass-card rounded-2xl p-8 md:p-14"
              glowColor="rgba(47, 168, 138, 0.08)"
            >
              <div className="absolute inset-0 opacity-[0.03]">
                <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-saffron blur-3xl" />
                <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-emerald blur-3xl" />
              </div>
              <div className="relative z-10 grid items-center gap-8 md:grid-cols-2">
                <div>
                  <h2 className="type-section text-paper">
                    Dive deeper into the data
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-paper-muted">
                    Browse all indicators, compare countries, and track trends across every dimension of India&apos;s progress.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href="/dashboard" className="btn-primary">
                      Explore All Indicators <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link href="/compare" className="btn-secondary">
                      Compare Countries
                    </Link>
                  </div>
                </div>
                <div className="hidden md:block">
                  <DataIllustration />
                </div>
              </div>
            </SpotlightCard>
          </ScrollReveal>
        </section>
      </main>
    </>
  );
}
