import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const format = searchParams.get("format") || "csv";

    const indicators = await prisma.indicator.findMany({
      include: {
        category: true,
        values: {
          include: { country: true },
          orderBy: { year: "desc" },
        },
      },
    });

    if (format === "csv") {
      const rows: string[] = [
        "Category,Indicator,Country,Country Code,Rank,Score,Unit,Year,Source,Confidence,Last Updated,Methodology",
      ];

      for (const indicator of indicators) {
        for (const value of indicator.values) {
          rows.push(
            [
              indicator.category.name,
              indicator.name,
              value.country.name,
              value.country.code,
              value.rank ?? "",
              value.score ?? "",
              indicator.unit ?? "",
              value.year,
              indicator.sourceOrg,
              value.confidence,
              value.lastUpdated ?? "",
              `"${(indicator.methodology ?? "").replace(/"/g, '""')}"`,
            ].join(",")
          );
        }
      }

      return new NextResponse(rows.join("\n"), {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": 'attachment; filename="bharat-meridian-data.csv"',
        },
      });
    }

    return NextResponse.json({ error: "Unsupported format" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
