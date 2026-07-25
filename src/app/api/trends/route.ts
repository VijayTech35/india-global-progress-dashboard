import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const indicators = await prisma.indicator.findMany({
      include: {
        category: { select: { name: true } },
        values: {
          where: { country: { code: "IN" } },
          orderBy: { year: "desc" },
          take: 2,
          include: { country: { select: { name: true } } },
        },
      },
      orderBy: { name: "asc" },
    });

    const trends = indicators
      .map((ind) => {
        const latest = ind.values[0];
        const previous = ind.values[1];

        if (!latest) return null;

        const rankChange = previous && latest.rank != null && previous.rank != null
          ? previous.rank - latest.rank
          : null;

        return {
          slug: ind.slug,
          name: ind.name,
          category: ind.category?.name ?? "Uncategorized",
          unit: ind.unit,
          sourceOrg: ind.sourceOrg,
          currentRank: latest.rank,
          currentScore: latest.score,
          previousRank: previous?.rank ?? null,
          previousScore: previous?.score ?? null,
          rankChange,
          year: latest.year,
        };
      })
      .filter(Boolean)
      .sort((a, b) => {
        if (!a?.rankChange || !b?.rankChange) return 0;
        return Math.abs(b.rankChange) - Math.abs(a.rankChange);
      });

    const improvers = trends.filter((t) => t && t.rankChange != null && t.rankChange > 0).slice(0, 10);
    const decliners = trends.filter((t) => t && t.rankChange != null && t.rankChange < 0).slice(0, 10);

    return NextResponse.json({ improvers, decliners });
  } catch (error) {
    console.error("Failed to fetch trends:", error);
    return NextResponse.json(
      { error: "Failed to fetch trends" },
      { status: 500 }
    );
  }
}
