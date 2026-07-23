import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const codes = searchParams.get("codes");
    const category = searchParams.get("category");

    if (!codes) {
      return NextResponse.json(
        { error: "codes query parameter is required" },
        { status: 400 }
      );
    }

    const codeList = codes
      .split(",")
      .map((c) => c.trim().toUpperCase())
      .filter(Boolean);

    if (codeList.length === 0) {
      return NextResponse.json(
        { error: "At least one country code is required" },
        { status: 400 }
      );
    }

    const whereClause: Record<string, unknown> = {
      country: { code: { in: codeList } },
    };

    const indicatorWhere: Record<string, unknown> = {
      values: whereClause,
    };

    if (category) {
      indicatorWhere.category = { slug: category };
    }

    const indicators = await prisma.indicator.findMany({
      where: indicatorWhere,
      include: {
        category: {
          select: { name: true, slug: true },
        },
        values: {
          where: whereClause,
          include: {
            country: {
              select: { name: true, code: true, flag: true },
            },
          },
          orderBy: { year: "desc" },
        },
      },
      orderBy: { name: "asc" },
    });

    return NextResponse.json(indicators);
  } catch (error) {
    console.error("Failed to compare indicators:", error);
    return NextResponse.json(
      { error: "Failed to compare indicators" },
      { status: 500 }
    );
  }
}
