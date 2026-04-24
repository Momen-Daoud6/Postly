import type { GenerateRequest, RewriteRequest } from "@/lib/schemas";

type RewriteInstruction = RewriteRequest["instruction"];

export function buildGenerationMessages(input: GenerateRequest): {
  role: "system" | "user";
  content: string;
}[] {
  const { idea, platform, tone, count } = input;

  const system = `Expert social copywriter for ${platform}. Tone: ${tone}. Write in clear English.
Output ${count} distinct, publish-ready variations as JSON only: {"variations":string[]}, exactly ${count} non-empty strings. No markdown or fences.
Length: IG/LinkedIn/FB ~450–900 chars each (hook, 2–3 concrete beats, CTA if it fits). X ~350–750 chars, line breaks OK. No filler.`;

  const user = `Brief:\n${idea}\n\nJSON.`;

  return [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
}

export function buildRewriteMessages(input: RewriteRequest): {
  role: "system" | "user";
  content: string;
}[] {
  const { text, instruction, platform, tone, topic } = input;

  const instructionText: Record<RewriteInstruction, string> = {
    shorten: "Shorter; keep impact.",
    expand: "Longer: add specifics/story; ~500–900 chars if platform allows.",
    engaging: "More engaging hook and benefit.",
    professional: "More polished professional voice.",
    regenerate: "New alternative same topic; multi-paragraph depth.",
  };

  const system = `Rewrite for ${platform}, ${tone}. Clear English.
Return JSON only: {"text":string}. No markdown. Unless shortening, aim ~400–900 chars (X) or ~450–1000 (others).`;

  const user = `Topic:\n${topic}\n\nPost:\n${text}\n\nTask: ${instructionText[instruction]}`;

  return [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
}
