import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { buildRewriteMessages } from "@/lib/prompts";
import {
  completeJson,
  maxOutputTokensForRewrite,
  parseSingleTextJson,
} from "@/lib/groq";
import { rewriteRequestSchema } from "@/lib/schemas";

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

  const parsed = rewriteRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.flatten().fieldErrors },
      { status: 400 },
    );
  }

  try {
    const messages = buildRewriteMessages(parsed.data);
    const raw = await completeJson({
      messages,
      max_tokens: maxOutputTokensForRewrite(),
    });
    const text = parseSingleTextJson(raw);
    return NextResponse.json({ text });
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
    console.error("[rewrite]", e);
    return NextResponse.json(
      {
        error:
          err.message || "Rewrite failed. Check your API key or try again.",
      },
      { status: 500 },
    );
  }
}
