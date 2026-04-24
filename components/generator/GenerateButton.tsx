"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function GenerateButton({
  onClick,
  loading,
  disabled,
  className,
  label = "Generate Content",
}: {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  label?: string;
}) {
  return (
    <Button
      type="button"
      size="lg"
      className={cn(
        "h-12 w-full rounded-xl text-base font-medium shadow-sm transition-all hover:shadow-md active:scale-[0.99] lg:h-11 lg:text-sm",
        className,
      )}
      disabled={disabled || loading}
      onClick={onClick}
    >
      {loading ? (
        <>
          <Loader2 className="size-4 animate-spin" aria-hidden />
          Generating…
        </>
      ) : (
        label
      )}
    </Button>
  );
}
