import Groq from "groq-sdk";

const DEFAULT_MODEL = "openai/gpt-oss-120b";

/** Groq on-demand tier often caps total request tokens (~8k); prompt + max_tokens must fit. */
function clampInt(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Math.floor(n)));
}

function maxTokensFromEnv(fallback: number) {
  const raw = process.env.GROQ_MAX_OUTPUT_TOKENS;
  if (!raw) return fallback;
  const n = Number.parseInt(raw, 10);
  if (Number.isNaN(n)) return fallback;
  return clampInt(n, 256, 4096);
}

/** Completion budget for generate (JSON with N variations). Lower when count is high. */
export function maxOutputTokensForGenerate(count: 3 | 5 | 7): number {
  const base = count === 7 ? 1800 : count === 5 ? 2000 : 2400;
  return maxTokensFromEnv(base);
}

export function maxOutputTokensForRewrite(): number {
  return maxTokensFromEnv(1400);
}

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
  max_tokens: number;
}): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not configured");
  }

  const client = new Groq({ apiKey });
  const max_tokens = clampInt(params.max_tokens, 256, 4096);

  try {
    const baseArgs = {
      model: DEFAULT_MODEL,
      temperature: 0.75,
      max_tokens,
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
    const err = e as {
      status?: number;
      message?: string;
      error?: { message?: string };
    };
    if (err?.status === 429) {
      const rate = new Error("Rate limited by Groq. Try again in a moment.");
      (rate as Error & { status?: number }).status = 429;
      throw rate;
    }
    const msg =
      typeof err?.message === "string"
        ? err.message
        : typeof err?.error?.message === "string"
          ? err.error.message
          : "";
    const status413 =
      err?.status === 413 ||
      /^413\b/.test(msg) ||
      /request too large/i.test(msg);
    if (status413 || (/limit\s+\d+.*requested\s+\d+/i.test(msg) && /token/i.test(msg))) {
      const tooBig = new Error(
        "Request too large for your Groq tier (token limit). Shorten your idea, use fewer variations, or set GROQ_MAX_OUTPUT_TOKENS lower. See https://console.groq.com/settings/billing for higher limits.",
      );
      (tooBig as Error & { status?: number }).status = 413;
      throw tooBig;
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
