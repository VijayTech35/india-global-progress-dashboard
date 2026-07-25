import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");
    const category = searchParams.get("category");

    if (!q || q.trim().length === 0) {
      return NextResponse.json(
        { error: "q query parameter is required" },
        { status: 400 }
      );
    }

    const term = q.trim();

    const where: Record<string, unknown> = {
      OR: [
        { name: { contains: term } },
        { category: { name: { contains: term } } },
        { sourceOrg: { contains: term } },
      ],
    };

    if (category && category !== "All") {
      where.category = { name: { contains: category } };
    }

    const indicators = await prisma.indicator.findMany({
      where,
      include: {
        category: {
          select: { name: true, slug: true, icon: true },
        },
        values: {
          where: { country: { code: "IN" } },
          orderBy: { year: "desc" },
          take: 1,
        },
      },
      orderBy: { name: "asc" },
    });

    const results = indicators.map((ind) => ({
      slug: ind.slug,
      name: ind.name,
      category: ind.category?.name ?? "Uncategorized",
      rank: ind.values[0]?.rank ?? null,
      score: ind.values[0]?.score ?? null,
    }));

    return NextResponse.json(results);
  } catch (error) {
    console.error("Search failed:", error);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
