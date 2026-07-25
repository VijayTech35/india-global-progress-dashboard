import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const indicators = await prisma.indicator.findMany({
      include: {
        category: { select: { name: true } },
        values: {
          orderBy: { year: "desc" },
          select: { year: true },
        },
      },
      orderBy: { name: "asc" },
    });

    const result = indicators.map((ind) => {
      const years = ind.values.map((v) => v.year).filter(Boolean) as number[];
      const uniqueYears = [...new Set(years)].sort((a, b) => b - a);

      return {
        slug: ind.slug,
        name: ind.name,
        category: ind.category?.name ?? "Uncategorized",
        sourceOrg: ind.sourceOrg,
        recordCount: ind.values.length,
        latestYear: uniqueYears[0] ?? null,
        earliestYear: uniqueYears[uniqueYears.length - 1] ?? null,
      };
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Failed to fetch data status:", error);
    return NextResponse.json(
      { error: "Failed to fetch data status" },
      { status: 500 }
    );
  }
}
