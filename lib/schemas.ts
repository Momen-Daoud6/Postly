import { z } from "zod";
import { OUTPUT_LANGUAGES } from "@/lib/languages";

const [lang0, ...langRest] = OUTPUT_LANGUAGES;
export const languageSchema = z.enum([lang0, ...langRest]);

export const platformSchema = z.enum([
  "Instagram",
  "LinkedIn",
  "X",
  "Facebook",
]);

export const toneSchema = z.enum([
  "Professional",
  "Casual",
  "Persuasive",
  "Funny",
  "Inspirational",
]);

export const variationCountSchema = z.union([
  z.literal(3),
  z.literal(5),
  z.literal(7),
]);

export const generateRequestSchema = z.object({
  idea: z.string().min(1, "Enter a content idea").max(4000),
  platform: platformSchema,
  tone: toneSchema,
  language: languageSchema,
  count: variationCountSchema,
});

export type GenerateRequest = z.infer<typeof generateRequestSchema>;

export const rewriteInstructionSchema = z.enum([
  "shorten",
  "expand",
  "engaging",
  "professional",
  "regenerate",
]);

export const rewriteRequestSchema = z.object({
  text: z.string().min(1).max(8000),
  instruction: rewriteInstructionSchema,
  platform: platformSchema,
  tone: toneSchema,
  language: languageSchema,
  topic: z.string().min(1).max(4000),
});

export type RewriteRequest = z.infer<typeof rewriteRequestSchema>;
