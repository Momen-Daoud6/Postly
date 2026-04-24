import type { GenerateRequest, RewriteRequest } from "@/lib/schemas";

type RewriteInstruction = RewriteRequest["instruction"];

export function buildGenerationMessages(input: GenerateRequest): {
  role: "system" | "user";
  content: string;
}[] {
  const { idea, platform, tone, count, language } = input;

  const system = `You are an elite social media strategist and copywriter.
Rules:
- Generate exactly ${count} distinct post variations for ${platform}.
- Topic / brief: provided by the user.
- Tone: ${tone}.
- Language: write every variation entirely in ${language}. Do not mix in other languages unless the user's brief explicitly requires it (e.g. a quoted phrase).
- LENGTH (important): write rich, substantial posts users can publish as-is.
  - Instagram, LinkedIn, Facebook: aim about 500–1200 characters per variation (multiple short paragraphs: strong hook, 2–4 supporting beats with specifics, optional social proof or example, clear CTA where it fits the brief).
  - X: aim about 400–900 characters; use line breaks between ideas; still feel complete—not a one-liner thread unless the brief demands ultra-short.
  - Never pad with filler; every paragraph should add value.
- Optimize for engagement on ${platform} (hashtags only if natural for the platform; emojis sparingly unless tone fits).
- Each variation must be standalone and ready to publish.
- Return ONLY valid minified JSON with this shape: {"variations": string[]}
- The "variations" array MUST have exactly ${count} non-empty strings. No markdown, no code fences, no commentary.`;

  const user = `Topic / content idea:\n${idea}\n\nProduce ${count} variations as JSON. All text must be in ${language}.`;

  return [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
}

export function buildRewriteMessages(input: RewriteRequest): {
  role: "system" | "user";
  content: string;
}[] {
  const { text, instruction, platform, tone, topic, language } = input;

  const instructionText: Record<RewriteInstruction, string> = {
    shorten: "Make it noticeably shorter while keeping the core message and impact.",
    expand:
      "Expand substantially: add concrete detail, mini-story, or proof; target noticeably longer than the original while staying suitable for social (aim roughly 500–1000+ characters when the platform allows).",
    engaging: "Rewrite to be more engaging: stronger hook, clearer benefit, more scroll-stopping.",
    professional: "Rewrite in a more polished, professional voice while staying authentic.",
    regenerate:
      "Write a completely NEW alternative post for the same topic (do not lightly paraphrase). Aim for the same kind of depth as a full Postly draft: multiple paragraphs with hook, substance, and CTA where appropriate.",
  };

  const system = `You rewrite social posts for ${platform} in a ${tone} tone.
Return ONLY valid minified JSON: {"text": string}
Rules:
- Single string field "text" only.
- Language: the rewritten post must be entirely in ${language} (same rules as generation — no unintended language mixing).
- Default to a substantial length when the task is not "shorten": prefer roughly 450–1000+ characters for Instagram/LinkedIn/Facebook-style depth, or 350–800 for X unless the task explicitly demands brevity.
- No markdown, no code fences, no commentary.
- The output must be ready to post on ${platform}.`;

  const user = `Original topic / brief:\n${topic}\n\nCurrent post:\n${text}\n\nTask: ${instructionText[instruction]}\n\nOutput language: ${language}.`;

  return [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
}
