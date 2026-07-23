import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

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

    const indiaLatest = indicator.values.find(
      (v) => v.country.code === "IN"
    );

    return NextResponse.json({
      ...indicator,
      indiaLatest: indiaLatest ?? null,
    });
  } catch (error) {
    console.error("Failed to fetch indicator:", error);
    return NextResponse.json(
      { error: "Failed to fetch indicator" },
      { status: 500 }
    );
  }
}
