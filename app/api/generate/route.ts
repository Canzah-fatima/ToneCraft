import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { GenerateRequestSchema, MarketingCopySchema } from "@/lib/schema";
import { compileMasterPrompt } from "@/lib/prompt";
import { withRetry } from "@/lib/retry";

export async function POST(req: NextRequest) {
  const json = await req.json().catch(() => null);
  const parsed = GenerateRequestSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid request payload", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json(
      { error: "Server is missing GEMINI_API_KEY. Add it to .env.local." },
      { status: 500 }
    );
  }

  const { productName, productDescription, platform, tone, temperature, topP } =
    parsed.data;

  const systemPrompt = compileMasterPrompt({
    productName,
    productDescription,
    platform,
    tone,
  });

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  try {
    const response = await withRetry(() =>
      ai.models.generateContent({
        model: "gemini-flash-latest",
        contents: `
${systemPrompt}

Generate the marketing copy.

Return ONLY valid JSON matching the required schema.

User Product:
Name: ${productName}

Description:
${productDescription}
`,
        config: {
          temperature,
          topP,
          responseMimeType: "application/json",
        },
      })
    );

    const raw = response.text || "{}";

    let candidate: unknown;
    try {
      candidate = JSON.parse(raw);
    } catch {
      return NextResponse.json(
        { error: "Model output could not be parsed as valid JSON." },
        { status: 502 }
      );
    }

    const validated = MarketingCopySchema.safeParse(candidate);

    if (!validated.success) {
      return NextResponse.json(
        { error: "Model response failed schema validation", details: validated.error.flatten() },
        { status: 502 }
      );
    }

    return NextResponse.json({ copy: validated.data, platform, tone });
  } catch (error) {
    console.error("[Generation Error]:", error);
    return NextResponse.json(
      { error: "Generation failed after retries." },
      { status: 502 }
    );
  }
}