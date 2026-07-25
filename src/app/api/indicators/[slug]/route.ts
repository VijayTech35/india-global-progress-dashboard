import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(request.url);
    const yearParam = searchParams.get("year");

    const indicator = await prisma.indicator.findUnique({
      where: { slug },
      include: {
        category: true,
        values: {
          include: {
            country: true,
          },
          orderBy: { year: "desc" },
        },
      },
    });

    if (!indicator) {
      return NextResponse.json(
        { error: "Indicator not found" },
        { status: 404 }
      );
    }

    const allYears = [...new Set(indicator.values.map((v) => v.year))].sort((a, b) => b - a);
    const latestYear = indicator.values[0]?.year ?? 2025;
    const selectedYear = yearParam ? parseInt(yearParam, 10) : latestYear;

    const indiaValues = indicator.values.filter((v) => v.country.code === "IN");
    const indiaLatest = indiaValues.find((v) => v.year === selectedYear) ?? indiaValues[0];

    const rankings = indicator.values
      .filter((v) => v.year === selectedYear)
      .sort((a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity))
      .map((v) => ({
        code: v.country.code,
        name: v.country.name,
        rank: v.rank,
        score: v.score,
        confidence: v.confidence,
      }));

    return NextResponse.json({
      slug: indicator.slug,
      name: indicator.name,
      description: indicator.description,
      methodology: indicator.methodology,
      sourceOrg: indicator.sourceOrg,
      sourceUrl: indicator.sourceUrl,
      unit: indicator.unit ?? "",
      category: indicator.category.name,
      higherIsBetter: indicator.higherIsBetter,
      confidence: indiaLatest?.confidence ?? "medium",
      india: indiaLatest
        ? { rank: indiaLatest.rank, score: indiaLatest.score }
        : { rank: null, score: null },
      rankings,
      years: allYears,
      selectedYear,
      historical: indicator.values
        .sort((a, b) => a.year - b.year)
        .reduce(
          (acc, v) => {
            const existing = acc.find((h) => h.year === v.year);
            if (!existing) {
              acc.push({ year: v.year, score: v.score });
            }
            return acc;
          },
          [] as Array<{ year: number; score: number | null }>
        ),
    });
  } catch (error) {
    console.error("Failed to fetch indicator:", error);
    return NextResponse.json(
      { error: "Failed to fetch indicator" },
      { status: 500 }
    );
  }
}
