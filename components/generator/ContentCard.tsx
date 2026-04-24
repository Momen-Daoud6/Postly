"use client";

import { useState } from "react";
import { Loader2, RefreshCw, Sparkles } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CharacterCounter } from "@/components/generator/CharacterCounter";
import { CopyButton } from "@/components/generator/CopyButton";
import type { GenerateRequest, RewriteRequest } from "@/lib/schemas";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type ApiError = { error?: string | Record<string, unknown> };

function readError(data: ApiError, fallback: string) {
  const e = data.error;
  if (typeof e === "string") return e;
  return fallback;
}

export function ContentCard({
  index,
  value,
  onChange,
  idea,
  platform,
  tone,
  language,
  globalLoading,
}: {
  index: number;
  value: string;
  onChange: (index: number, next: string) => void;
  idea: string;
  platform: GenerateRequest["platform"];
  tone: GenerateRequest["tone"];
  language: GenerateRequest["language"];
  globalLoading?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const disabled = busy || globalLoading;

  async function callRewrite(instruction: RewriteRequest["instruction"]) {
    if (!idea.trim()) {
      toast.error("Add a topic in the input panel first.");
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/rewrite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: value,
          instruction,
          platform,
          tone,
          language,
          topic: idea,
        } satisfies RewriteRequest),
      });
      const data = (await res.json().catch(() => ({}))) as ApiError & {
        text?: string;
      };
      if (!res.ok) {
        toast.error(readError(data, "Could not update this variation."));
        return;
      }
      if (typeof data.text === "string" && data.text.trim()) {
        onChange(index, data.text.trim());
        toast.success("Variation updated");
      }
    } catch {
      toast.error("Network error while rewriting.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card className="rounded-2xl border-border/60 shadow-sm shadow-black/5 transition-shadow hover:shadow-md dark:shadow-black/30">
      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-4">
        <span className="text-sm font-medium tracking-tight">
          Variation {index + 1}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger
              disabled={disabled}
              aria-label="Improve or rewrite"
              className={cn(
                buttonVariants({ variant: "secondary", size: "sm" }),
                "rounded-xl gap-1.5",
              )}
            >
              {busy ? (
                <Loader2 className="size-4 animate-spin" aria-hidden />
              ) : (
                <Sparkles className="size-4" aria-hidden />
              )}
              Improve
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-44">
              <DropdownMenuLabel>Rewrite</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => void callRewrite("shorten")}
              >
                Shorten
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => void callRewrite("expand")}
              >
                Expand
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => void callRewrite("engaging")}
              >
                More engaging
              </DropdownMenuItem>
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => void callRewrite("professional")}
              >
                More professional
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => void callRewrite("regenerate")}
              >
                Regenerate this variation
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="rounded-xl gap-1.5 text-muted-foreground"
            disabled={disabled}
            aria-label="Regenerate this variation"
            onClick={() => void callRewrite("regenerate")}
          >
            <RefreshCw className="size-4" aria-hidden />
            <span className="hidden sm:inline">Regenerate</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="px-4 pt-4">
        <Textarea
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(index, e.target.value)}
          rows={12}
          className="min-h-[260px] resize-y rounded-xl border-border/80 bg-background/80 text-base leading-relaxed md:text-sm"
        />
      </CardContent>
      <CardFooter className="flex flex-col gap-3 border-t border-border/60 px-4 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <CharacterCounter value={value} />
        <CopyButton text={value} className="w-full sm:w-auto" />
      </CardFooter>
    </Card>
  );
}
