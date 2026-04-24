"use client";

import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopy } from "@/hooks/useCopy";
import { cn } from "@/lib/utils";

export function CopyButton({
  text,
  className,
  size = "sm",
}: {
  text: string;
  className?: string;
  size?: "sm" | "default" | "lg" | "icon";
}) {
  const copy = useCopy();
  return (
    <Button
      type="button"
      variant="outline"
      size={size}
      className={cn("rounded-xl gap-2 touch-manipulation", className)}
      aria-label="Copy to clipboard"
      onClick={() => void copy(text)}
    >
      <Copy className="size-4 shrink-0" aria-hidden />
      Copy
    </Button>
  );
}
