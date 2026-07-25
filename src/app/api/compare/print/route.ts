import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const codes = searchParams.get("codes");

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

    const countries = await prisma.country.findMany({
      where: { code: { in: codeList } },
    });

    const countryMap = new Map(countries.map((c) => [c.code, c.name]));

    const indicators = await prisma.indicator.findMany({
      where: {
        values: { some: { country: { code: { in: codeList } } } },
      },
      include: {
        category: { select: { name: true } },
        values: {
          where: { country: { code: { in: codeList } } },
          include: {
            country: { select: { code: true } },
          },
          orderBy: { year: "desc" },
        },
      },
      orderBy: { name: "asc" },
    });

    const rows = indicators.map((ind) => {
      const row: Record<string, string | number | null> = {
        indicator: ind.name,
        category: ind.category?.name ?? "",
        unit: ind.unit ?? "",
      };
      for (const code of codeList) {
        const val = ind.values.find((v) => v.country.code === code);
        row[`${countryMap.get(code) ?? code} Rank`] = val?.rank ?? null;
        row[`${countryMap.get(code) ?? code} Score`] = val?.score ?? null;
      }
      return row;
    });

    return NextResponse.json({ countries: codeList, rows });
  } catch (error) {
    console.error("Print data failed:", error);
    return NextResponse.json(
      { error: "Failed to generate print data" },
      { status: 500 }
    );
  }
}
