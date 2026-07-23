import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { question } = await request.json();

    if (!question || typeof question !== "string") {
      return NextResponse.json(
        { error: "A valid question string is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        answer:
          "AI features require an ANTHROPIC_API_KEY. Please add it to your .env file to enable AI-powered insights.",
      });
    }

    const keywords = question
      .split(/\s+/)
      .filter((w: string) => w.length > 2)
      .slice(0, 10);

    const indicators = await prisma.indicator.findMany({
      where: {
        OR: [
          ...keywords.map((k: string) => ({
            name: { contains: k },
          })),
          ...keywords.map((k: string) => ({
            description: { contains: k },
          })),
          ...keywords.map((k: string) => ({
            sourceOrg: { contains: k },
          })),
        ],
      },
      include: {
        category: { select: { name: true } },
        values: {
          where: { country: { code: "IN" } },
          orderBy: { year: "desc" },
          take: 3,
        },
      },
      take: 10,
    });

    const context = indicators.map((ind) => ({
      name: ind.name,
      category: ind.category.name,
      sourceOrg: ind.sourceOrg,
      unit: ind.unit,
      latestValues: ind.values.map((v) => ({
        year: v.year,
        score: v.score,
        rank: v.rank,
      })),
    }));

    const { default: Anthropic } = await import("@anthropic-ai/sdk");
    const client = new Anthropic({ apiKey });

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `You are an expert analyst for the Bharat Meridian platform — a comprehensive India development data tracker. Answer the following question using ONLY the provided indicator data as context. If the data is insufficient, say so clearly.

Question: ${question}

Available indicator data:
${JSON.stringify(context, null, 2)}

Provide a clear, concise, data-grounded answer. Cite specific indicators and values where possible.`,
        },
      ],
    });

    const answer =
      response.content[0].type === "text"
        ? response.content[0].text
        : "Unable to generate response.";

    return NextResponse.json({ answer });
  } catch (error) {
    console.error("AI insight generation failed:", error);
    return NextResponse.json(
      { error: "Failed to generate AI insight" },
      { status: 500 }
    );
  }
}
