"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import type { GenerateRequest } from "@/lib/schemas";

type ApiErrorBody = { error?: string | Record<string, string[] | undefined> };

function formatApiError(data: ApiErrorBody, fallback: string) {
  const { error } = data;
  if (typeof error === "string") return error;
  if (error && typeof error === "object") {
    const parts = Object.values(error).flat().filter(Boolean) as string[];
    if (parts.length) return parts.join(" ");
  }
  return fallback;
}

export function useGenerateContent() {
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [variations, setVariations] = useState<string[]>([]);

  const generate = useCallback(
    async (payload: GenerateRequest): Promise<string[] | null> => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = (await res.json().catch(() => ({}))) as ApiErrorBody & {
          variations?: string[];
        };
        if (!res.ok) {
          const msg = formatApiError(data, "Generation failed");
          setError(msg);
          toast.error(msg);
          return null;
        }
        const next = Array.isArray(data.variations)
          ? data.variations.map((v) => (typeof v === "string" ? v : ""))
          : [];
        setVariations(next);
        return next;
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Generation failed";
        setError(msg);
        toast.error(msg);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const reset = useCallback(() => {
    setVariations([]);
    setError(null);
  }, []);

  return {
    generate,
    isLoading,
    error,
    variations,
    setVariations,
    reset,
  };
}
