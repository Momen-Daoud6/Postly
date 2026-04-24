/** Output languages for generation & rewrite (aligned with `languageSchema`). */
export const OUTPUT_LANGUAGES = [
  "English",
  "Arabic",
  "Spanish",
  "French",
  "German",
  "Portuguese",
  "Italian",
  "Turkish",
  "Hindi",
  "Japanese",
  "Korean",
  "Chinese (Simplified)",
] as const;

export type OutputLanguage = (typeof OUTPUT_LANGUAGES)[number];
