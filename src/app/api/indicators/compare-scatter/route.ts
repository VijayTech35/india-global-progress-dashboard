import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const xSlug = searchParams.get("x");
    const ySlug = searchParams.get("y");

    if (!xSlug || !ySlug) {
      return NextResponse.json({ error: "x and y query params required" }, { status: 400 });
    }

    const [xInd, yInd] = await Promise.all([
      prisma.indicator.findUnique({
        where: { slug: xSlug },
        include: {
          values: {
            include: { country: { select: { code: true, name: true, region: true } } },
          },
        },
      }),
      prisma.indicator.findUnique({
        where: { slug: ySlug },
        include: {
          values: {
            include: { country: { select: { code: true, name: true } } },
          },
        },
      }),
    ]);

    if (!xInd || !yInd) {
      return NextResponse.json({ error: "Indicator not found" }, { status: 404 });
    }

    const xByCode = new Map<string, { value: number; rank: number }>();
    for (const v of xInd.values) {
      if (v.country?.code && v.score != null) {
        const existing = xByCode.get(v.country.code);
        if (!existing || (v.year ?? 0) > (existing as any).year) {
          xByCode.set(v.country.code, { value: v.score, rank: v.rank ?? 0 });
        }
      }
    }

    const points = [];
    for (const v of yInd.values) {
      if (!v.country?.code || v.score == null) continue;
      const xVal = xByCode.get(v.country.code);
      if (!xVal) continue;

      points.push({
        iso: v.country.code,
        country: v.country.name,
        x: xVal.value,
        y: v.score,
        region: (v.country as any).region ?? "Other",
      });
    }

    return NextResponse.json({ points });
  } catch (error) {
    console.error("Failed to compute scatter data:", error);
    return NextResponse.json({ error: "Failed to compute scatter data" }, { status: 500 });
  }
}
