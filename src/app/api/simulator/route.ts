import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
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

    const result = categories.map((cat) => {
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

    return NextResponse.json(result);
  } catch (error) {
    console.error("Simulator data fetch failed:", error);
    return NextResponse.json(
      { error: "Failed to fetch simulator data" },
      { status: 500 }
    );
  }
}
