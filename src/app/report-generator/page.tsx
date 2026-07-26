import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { ReportGeneratorClient } from "@/components/report/ReportGeneratorClient";

export const dynamic = "force-dynamic";

function ReportSkeleton() {
  return (
    <div className="relative z-10">
      <div className="mx-auto max-w-5xl px-6 py-10 md:py-14">
        <div className="h-3 w-20 rounded-full shimmer-premium mb-3" />
        <div className="h-7 w-72 rounded shimmer-premium mb-2" />
        <div className="h-4 w-96 rounded shimmer-premium max-w-full" />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl border border-horizon/30 bg-panel p-6">
              <div className="h-5 w-32 rounded shimmer-premium mb-4" />
              <div className="space-y-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="h-4 w-4 rounded shimmer-premium" />
                    <div className="h-4 w-40 rounded shimmer-premium" />
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-horizon/30 bg-panel p-6">
              <div className="h-5 w-36 rounded shimmer-premium mb-4" />
              <div className="grid grid-cols-3 gap-3">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-20 rounded-xl shimmer-premium" />
                ))}
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-horizon/30 bg-panel p-6">
            <div className="h-5 w-28 rounded shimmer-premium mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-4 rounded shimmer-premium" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

async function fetchReportData() {
  try {
    const [categories, countries] = await Promise.all([
      prisma.category.findMany({
        include: {
          indicators: {
            include: {
              values: {
                orderBy: { year: "desc" },
                take: 1,
                include: { country: true },
              },
            },
          },
        },
        orderBy: { name: "asc" },
      }),
      prisma.country.findMany({
        orderBy: { name: "asc" },
        select: { code: true, name: true, region: true },
      }),
    ]);

    const enriched = categories.map((cat) => {
      const indicators = cat.indicators.map((ind) => {
        const val = ind.values[0];
        return {
          name: ind.name,
          slug: ind.slug,
          unit: ind.unit,
          sourceOrg: ind.sourceOrg,
          higherIsBetter: ind.higherIsBetter,
          rank: val?.rank ?? null,
          score: val?.score ?? null,
          countryCode: val?.country.code ?? null,
          year: val?.year ?? 2024,
        };
      });

      return {
        name: cat.name,
        slug: cat.slug,
        icon: cat.icon,
        indicatorCount: cat.indicators.length,
        indicators,
      };
    });

    return { categories: enriched, countries };
  } catch {
    return { categories: [], countries: [] };
  }
}

export default function ReportGeneratorPage() {
  return (
    <Suspense fallback={<ReportSkeleton />}>
      <ReportPageContent />
    </Suspense>
  );
}

async function ReportPageContent() {
  const data = await fetchReportData();
  return <ReportGeneratorClient categories={data.categories} countries={data.countries} />;
}
