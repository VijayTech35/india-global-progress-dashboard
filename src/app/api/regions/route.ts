import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const countries = await prisma.country.findMany({
      select: { code: true, name: true, region: true },
    });

    const regionMap = new Map<string, { name: string; code: string }[]>();
    for (const c of countries) {
      const region = (c as any).region ?? "Other";
      if (!regionMap.has(region)) regionMap.set(region, []);
      regionMap.get(region)!.push({ name: c.name, code: c.code });
    }

    const regions = Array.from(regionMap.entries()).map(([name, members]) => ({
      name,
      countryCount: members.length,
      countries: members.slice(0, 10),
    }));

    return NextResponse.json(regions);
  } catch (error) {
    console.error("Failed to fetch regions:", error);
    return NextResponse.json({ error: "Failed to fetch regions" }, { status: 500 });
  }
}
