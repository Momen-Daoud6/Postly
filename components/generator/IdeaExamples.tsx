"use client";

import { EXAMPLE_CONTENT_IDEAS } from "@/lib/example-ideas";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function IdeaExamples({
  onPick,
  disabled,
  className,
}: {
  onPick: (text: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-2", className)}>
      <Label className="text-muted-foreground">Example ideas — tap to use</Label>
      <p className="text-xs text-muted-foreground">
        Full prompt fills the box below; hover a chip on desktop to preview. Use
        your own product names, dates, and CTAs.
      </p>
      <div className="flex flex-wrap gap-2">
        {EXAMPLE_CONTENT_IDEAS.map((ex) => (
          <Button
            key={ex.label}
            type="button"
            variant="secondary"
            size="sm"
            disabled={disabled}
            title={ex.text}
            className="rounded-xl border border-border/60 px-3 py-2 text-sm font-medium"
            onClick={() => onPick(ex.text)}
          >
            {ex.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
