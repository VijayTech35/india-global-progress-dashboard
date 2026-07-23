import { Suspense } from "react";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { HeroStats } from "@/components/dashboard/HeroStats";
import { CategoryCard } from "@/components/dashboard/CategoryCard";
import { ArrowRight, Globe, BarChart3, Users, Scale } from "lucide-react";

function SkeletonHero() {
  return (
    <section className="relative w-full overflow-hidden rounded-2xl border border-horizon/40 bg-panel px-8 py-14 md:px-14 md:py-20">
      <div className="animate-pulse space-y-4">
        <div className="h-4 w-24 rounded-full bg-horizon/60" />
        <div className="h-10 w-3/4 rounded-lg bg-horizon/40" />
        <div className="h-6 w-48 rounded-lg bg-horizon/40" />
        <div className="mt-8 h-1 w-full rounded-full bg-horizon/30" />
      </div>
    </section>
  );
}

function SkeletonCategoryGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse rounded-xl border border-horizon/40 bg-panel p-6"
        >
          <div className="flex items-start justify-between">
            <div className="h-10 w-10 rounded-lg bg-horizon/60" />
            <div className="h-4 w-8 rounded bg-horizon/40" />
          </div>
          <div className="mt-4 h-5 w-3/4 rounded bg-horizon/40" />
          <div className="mt-2 h-4 w-full rounded bg-horizon/30" />
          <div className="mt-5 border-t border-horizon/40 pt-4">
            <div className="h-8 w-16 rounded bg-horizon/40" />
          </div>
        </div>
      ))}
    </div>
  );
}

async function fetchCategories() {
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
}

function QuickStatCard({
  label,
  rank,
  icon,
}: {
  label: string;
  rank: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-horizon/40 bg-panel px-4 py-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-horizon/60">
        {icon}
      </div>
      <div>
        <span className="font-heading text-xl font-bold text-saffron">
          #{rank}
        </span>
        <p className="text-xs text-paper-muted">{label}</p>
      </div>
    </div>
  );
}

async function CategoriesSection() {
  const categories = await fetchCategories();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {categories.map((cat) => (
        <CategoryCard key={cat.slug} {...cat} />
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <main className="flex-1">
        <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="mb-4">
            <span className="inline-block rounded-full bg-saffron/10 px-3 py-1 text-xs font-medium text-saffron">
              India&apos;s Global Progress Dashboard
            </span>
          </div>

          <h1 className="max-w-3xl font-heading text-3xl font-bold tracking-tight text-paper md:text-5xl">
            Where does India stand in the world?
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-paper-muted">
            Explore how India ranks against the world across economy, society, governance, technology, education, healthcare, and more.
          </p>

          <Suspense fallback={<SkeletonHero />}>
            <div className="mt-10">
              <HeroStats
                rank={134}
                score={0.644}
                indicatorName="Human Development Index"
                category="Development"
              />
            </div>
          </Suspense>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-16">
          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <QuickStatCard
              label="GDP (Nominal)"
              rank={5}
              icon={<BarChart3 className="h-4 w-4 text-saffron" />}
            />
            <QuickStatCard
              label="Human Development"
              rank={134}
              icon={<Users className="h-4 w-4 text-saffron" />}
            />
            <QuickStatCard
              label="Gender Inequality"
              rank={39}
              icon={<Scale className="h-4 w-4 text-saffron" />}
            />
            <QuickStatCard
              label="Democracy Index"
              rank={41}
              icon={<Globe className="h-4 w-4 text-saffron" />}
            />
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold text-paper">
                Explore by Category
              </h2>
              <p className="mt-1 text-sm text-paper-muted">
                10 thematic areas covering India&apos;s global positioning
              </p>
            </div>
          </div>

          <Suspense fallback={<SkeletonCategoryGrid />}>
            <CategoriesSection />
          </Suspense>
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-20">
          <div className="rounded-2xl border border-horizon/40 bg-panel p-8 text-center md:p-12">
            <h2 className="font-heading text-2xl font-bold text-paper md:text-3xl">
              Dive deeper into the data
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm text-paper-muted">
              Browse all indicators, compare countries, and track trends across every dimension of India&apos;s progress.
            </p>
            <Link
              href="/dashboard"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-saffron px-6 py-3 font-heading text-sm font-semibold text-ink transition-colors hover:bg-saffron/90"
            >
              Explore All Indicators
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
