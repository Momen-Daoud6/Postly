import Groq from "groq-sdk";

const DEFAULT_MODEL = "openai/gpt-oss-120b";

function extractJsonObject(raw: string): string {
  const trimmed = raw.trim();
  const fence = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence?.[1]) return fence[1].trim();
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start !== -1 && end !== -1 && end > start) {
    return trimmed.slice(start, end + 1);
  }
  return trimmed;
}

export async function completeJson(params: {
  messages: { role: "system" | "user"; content: string }[];
}): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not configured");
  }

  const client = new Groq({ apiKey });

  try {
    const baseArgs = {
      model: DEFAULT_MODEL,
      temperature: 0.75,
      max_tokens: 8192,
      messages: params.messages,
    } as const;

    let completion;
    try {
      completion = await client.chat.completions.create({
        ...baseArgs,
        response_format: { type: "json_object" },
      });
    } catch {
      completion = await client.chat.completions.create({
        ...baseArgs,
      });
    }
    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("Empty model response");
    }
    return content;
  } catch (e) {
    const err = e as { status?: number; message?: string };
    if (err?.status === 429) {
      const rate = new Error("Rate limited by Groq. Try again in a moment.");
      (rate as Error & { status?: number }).status = 429;
      throw rate;
    }
    throw e;
  }
}

export function parseVariationsJson(
  raw: string,
  expectedCount: number,
): string[] {
  const slice = extractJsonObject(raw);
  let parsed: unknown;
  try {
    parsed = JSON.parse(slice);
  } catch {
    throw new Error("Model returned invalid JSON");
  }
  if (!parsed || typeof parsed !== "object") {
    throw new Error("Invalid JSON shape");
  }
  const variations = (parsed as { variations?: unknown }).variations;
  if (!Array.isArray(variations)) {
    throw new Error('JSON must include a "variations" array');
  }
  const strings = variations
    .map((v) => (typeof v === "string" ? v.trim() : ""))
    .filter(Boolean);
  if (strings.length === 0) {
    throw new Error("No variations returned");
  }
  if (strings.length >= expectedCount) {
    return strings.slice(0, expectedCount);
  }
  const placeholder =
    "This slot did not return text — use Regenerate on this card.";
  return [
    ...strings,
    ...Array.from({ length: expectedCount - strings.length }, () => placeholder),
  ];
}

export function parseSingleTextJson(raw: string): string {
  const slice = extractJsonObject(raw);
  let parsed: unknown;
  try {
    parsed = JSON.parse(slice);
  } catch {
    throw new Error("Model returned invalid JSON");
  }
  if (!parsed || typeof parsed !== "object") {
    throw new Error("Invalid JSON shape");
  }
  const text = (parsed as { text?: unknown }).text;
  if (typeof text !== "string" || !text.trim()) {
    throw new Error('JSON must include a non-empty "text" string');
  }
  return text.trim();
}
