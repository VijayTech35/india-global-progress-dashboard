import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

interface ChatMessage {
  role: string;
  content: string;
}

export async function POST(request: Request) {
  try {
    const { message, history } = (await request.json()) as {
      message: string;
      history: ChatMessage[];
    };

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "A valid message string is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;

    const keywords = message
      .split(/\s+/)
      .filter((w) => w.length > 2)
      .slice(0, 10);

    const indicators = await prisma.indicator.findMany({
      where: {
        OR: [
          ...keywords.map((k) => ({ name: { contains: k } })),
          ...keywords.map((k) => ({ description: { contains: k } })),
          ...keywords.map((k) => ({ sourceOrg: { contains: k } })),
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
      sourceUrl: ind.sourceUrl,
      latestValues: ind.values.map((v) => ({
        year: v.year,
        score: v.score,
        rank: v.rank,
      })),
    }));

    const sources = indicators.map((ind) => ({
      name: ind.sourceOrg,
      url: ind.sourceUrl,
    }));

    if (!apiKey) {
      return NextResponse.json({
        response: generateMockResponse(message, context),
        sources,
      });
    }

    const formattedHistory = (history || [])
      .filter((m) => m.role === "user" || m.role === "assistant")
      .slice(-10)
      .map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      }));

    const { default: Anthropic } = await import("@anthropic-ai/sdk");
    const client = new Anthropic({ apiKey });

    const systemPrompt = `You are an expert analyst for the Bharat Meridian platform — a comprehensive India development data tracker. You have access to India's indicator data from various global indices. Answer questions using ONLY the provided indicator data as context. Be clear, concise, and data-grounded. Cite specific indicators and values where possible. If the data is insufficient to answer, say so honestly. Keep responses focused and under 200 words.`;

    const messages = [
      ...formattedHistory,
      {
        role: "user" as const,
        content: `Question: ${message}\n\nAvailable indicator data:\n${JSON.stringify(context, null, 2)}`,
      },
    ];

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: systemPrompt,
      messages,
    });

    const responseText =
      response.content[0].type === "text"
        ? response.content[0].text
        : "Unable to generate response.";

    return NextResponse.json({ response: responseText, sources });
  } catch (error) {
    console.error("Chat AI failed:", error);
    return NextResponse.json(
      { error: "Failed to process chat message" },
      { status: 500 }
    );
  }
}

function generateMockResponse(
  question: string,
  context: Array<{
    name: string;
    category: string;
    sourceOrg: string;
    unit?: string | null;
    latestValues: Array<{ year: number; score: number | null; rank: number | null }>;
  }>
): string {
  const q = question.toLowerCase();

  if (context.length === 0) {
    return `Based on the Bharat Meridian database, I don't have specific indicators matching "${question}". Try asking about topics like GDP, HDI, education, healthcare, corruption, innovation, or environmental performance. I have data across 10 categories covering India's global rankings.`;
  }

  const lines = context.map((ind) => {
    const latest = ind.latestValues[0];
    if (!latest) return `- ${ind.name} (${ind.category}, ${ind.sourceOrg}): No recent data available.`;

    const parts = [`- ${ind.name} (${ind.category}):`];
    if (latest.rank) parts.push(`Rank #${latest.rank}`);
    if (latest.score !== null) parts.push(`Score: ${latest.score} ${ind.unit || ""}`);
    parts.push(`Year: ${latest.year}, Source: ${ind.sourceOrg}`);
    return parts.join(" ");
  });

  const greeting = q.includes("hello") || q.includes("hi") || q.includes("hey")
    ? "Hello! "
    : "";

  return `${greeting}Here's what I found regarding "${question}":\n\n${lines.join("\n")}\n\nThis data is sourced from ${[...new Set(context.map((c) => c.sourceOrg))].join(", ")}. For the most up-to-date figures, please verify with the original source organizations.`;
}
