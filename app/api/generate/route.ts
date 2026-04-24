import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { buildGenerationMessages } from "@/lib/prompts";
import {
  completeJson,
  maxOutputTokensForGenerate,
  parseVariationsJson,
} from "@/lib/groq";
import { generateRequestSchema } from "@/lib/schemas";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = generateRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  try {
    const messages = buildGenerationMessages(parsed.data);
    const raw = await completeJson({
      messages,
      max_tokens: maxOutputTokensForGenerate(parsed.data.count),
    });
    const variations = parseVariationsJson(raw, parsed.data.count);
    const cleaned = variations.map((v) => v.trim()).filter(Boolean);
    if (cleaned.length === 0) {
      return NextResponse.json(
        { error: "The model returned no usable variations." },
        { status: 502 },
      );
    }
    return NextResponse.json({ variations: cleaned });
  } catch (e) {
    const err = e as Error & { status?: number };
    if (err.status === 429) {
      return NextResponse.json(
        { error: err.message || "Rate limited. Try again shortly." },
        { status: 429 },
      );
    }
    if (err.status === 413) {
      return NextResponse.json(
        { error: err.message || "Request too large for Groq." },
        { status: 413 },
      );
    }
    console.error("[generate]", e);
    return NextResponse.json(
      {
        error:
          err.message ||
          "Generation failed. Check your API key or try again.",
      },
      { status: 500 },
    );
  }
}
