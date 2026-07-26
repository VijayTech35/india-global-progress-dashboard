import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { SimulatorClient } from "@/components/simulator/SimulatorClient";

export const dynamic = "force-dynamic";

function SimulatorSkeleton() {
  return (
    <div className="relative z-10">
      <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
        <div className="h-3 w-20 rounded-full shimmer-premium mb-3" />
        <div className="h-7 w-64 rounded shimmer-premium mb-2" />
        <div className="h-4 w-96 rounded shimmer-premium max-w-full" />

        <div className="mt-8 grid gap-4 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-horizon/30 bg-panel p-5">
                <div className="flex justify-between mb-3">
                  <div className="h-4 w-28 rounded shimmer-premium" />
                  <div className="h-5 w-12 rounded shimmer-premium" />
                </div>
                <div className="h-2 w-full rounded-full shimmer-premium" />
              </div>
            ))}
          </div>
          <div className="lg:col-span-3 space-y-6">
            <div className="rounded-2xl border border-horizon/30 bg-panel p-6">
              <div className="h-4 w-36 rounded shimmer-premium mb-4" />
              <div className="h-[280px] rounded shimmer-premium" />
            </div>
            <div className="rounded-2xl border border-horizon/30 bg-panel p-6">
              <div className="h-4 w-48 rounded shimmer-premium mb-4" />
              <div className="h-[250px] rounded shimmer-premium" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

async function fetchSimulatorData() {
  try {
    const categories = await prisma.category.findMany({
      include: {
        indicators: {
          include: {
            values: {
              where: { country: { code: "IN" } },
              orderBy: { year: "desc" },
              take: 2,
              include: { country: true },
            },
          },
        },
      },
      orderBy: { name: "asc" },
    });

    return categories.map((cat) => {
      const indicators = cat.indicators.map((ind) => {
        const latest = ind.values[0];
        const previous = ind.values[1];
        return {
          name: ind.name,
          slug: ind.slug,
          unit: ind.unit,
          higherIsBetter: ind.higherIsBetter,
          currentRank: latest?.rank ?? null,
          currentScore: latest?.score ?? null,
          previousRank: previous?.rank ?? null,
          previousScore: previous?.score ?? null,
          year: latest?.year ?? 2024,
        };
      });

      const ranks = indicators
        .map((i) => i.currentRank)
        .filter((r): r is number => r !== null);
      const avgRank = ranks.length > 0
        ? Math.round(ranks.reduce((a, b) => a + b, 0) / ranks.length)
        : 0;

      return {
        name: cat.name,
        slug: cat.slug,
        icon: cat.icon,
        avgRank,
        indicatorCount: cat.indicators.length,
        indicators,
      };
    });
  } catch {
    return [];
  }
}

export default function SimulatorPage() {
  return (
    <Suspense fallback={<SimulatorSkeleton />}>
      <SimulatorPageContent />
    </Suspense>
  );
}

async function SimulatorPageContent() {
  const categories = await fetchSimulatorData();
  return <SimulatorClient categories={categories} />;
}
