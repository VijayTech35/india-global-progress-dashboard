import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await params;
    const iso = code.toUpperCase();

    const country = await prisma.country.findUnique({
      where: { code: iso },
    });

    if (!country) {
      return NextResponse.json({ error: "Country not found" }, { status: 404 });
    }

    const indicators = await prisma.indicator.findMany({
      include: {
        category: { select: { name: true, slug: true } },
        values: {
          where: { country: { code: iso } },
          orderBy: { year: "desc" },
          take: 1,
        },
        _count: { select: { values: true } },
      },
      orderBy: { name: "asc" },
    });

    const enriched = indicators.map((ind) => {
      const latestVal = ind.values[0];
      return {
        slug: ind.slug,
        name: ind.name,
        unit: ind.unit,
        sourceOrg: ind.sourceOrg,
        higherIsBetter: ind.higherIsBetter,
        category: ind.category?.name ?? "Uncategorized",
        totalCountries: ind._count.values,
        india: latestVal
          ? { rank: latestVal.rank, score: latestVal.score }
          : null,
        rankings: [
          {
            iso: iso,
            country: country.name,
            rank: latestVal?.rank ?? null,
            score: latestVal?.score ?? null,
          },
        ],
      };
    });

    return NextResponse.json({
      iso,
      name: country.name,
      indicators: enriched,
    });
  } catch (error) {
    console.error("Failed to fetch country profile:", error);
    return NextResponse.json(
      { error: "Failed to fetch country profile" },
      { status: 500 }
    );
  }
}
