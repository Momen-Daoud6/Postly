"use client";

import { cn } from "@/lib/utils";

export function CharacterCounter({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "tabular-nums text-xs text-muted-foreground",
        className,
      )}
    >
      {value.length} characters
    </span>
  );
}
