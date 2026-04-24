"use client";

import { useCallback } from "react";
import { toast } from "sonner";

export function useCopy() {
  return useCallback(async (text: string) => {
    if (!text.trim()) {
      toast.error("Nothing to copy");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Could not copy. Try selecting the text manually.");
    }
  }, []);
}
