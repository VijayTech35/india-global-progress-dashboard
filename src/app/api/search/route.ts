import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");

    if (!q || q.trim().length === 0) {
      return NextResponse.json(
        { error: "q query parameter is required" },
        { status: 400 }
      );
    }

    const term = q.trim();

    const indicators = await prisma.indicator.findMany({
      where: {
        OR: [
          { name: { contains: term } },
          { category: { name: { contains: term } } },
          { sourceOrg: { contains: term } },
        ],
      },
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

    return NextResponse.json(indicators);
  } catch (error) {
    console.error("Search failed:", error);
    return NextResponse.json({ error: "Search failed" }, { status: 500 });
  }
}
