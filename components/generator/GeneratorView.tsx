"use client";

import { startTransition, useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Layers, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PromptInput } from "@/components/generator/PromptInput";
import { IdeaExamples } from "@/components/generator/IdeaExamples";
import { PlatformSelector } from "@/components/generator/PlatformSelector";
import { ToneSelector } from "@/components/generator/ToneSelector";
import { LanguageSelector } from "@/components/generator/LanguageSelector";
import { VariationCountSelector } from "@/components/generator/VariationCountSelector";
import { GenerateButton } from "@/components/generator/GenerateButton";
import { ContentCard } from "@/components/generator/ContentCard";
import { Button } from "@/components/ui/button";
import { useGenerateContent } from "@/hooks/useGenerateContent";
import { useCopy } from "@/hooks/useCopy";
import {
  appendHistoryEntry,
  loadDraftFromStorage,
  useDraftPersistence,
} from "@/hooks/useDraftPersistence";
import type { GenerateRequest } from "@/lib/schemas";
import { OUTPUT_LANGUAGES } from "@/lib/languages";
import { cn } from "@/lib/utils";

type MobileTab = "input" | "results";

export function GeneratorView() {
  const [idea, setIdea] = useState("");
  const [platform, setPlatform] =
    useState<GenerateRequest["platform"]>("Instagram");
  const [tone, setTone] = useState<GenerateRequest["tone"]>("Professional");
  const [language, setLanguage] =
    useState<GenerateRequest["language"]>("English");
  const [count, setCount] = useState<GenerateRequest["count"]>(5);
  const [mobileTab, setMobileTab] = useState<MobileTab>("input");
  const [hydrated, setHydrated] = useState(false);

  const { generate, isLoading, error, variations, setVariations } =
    useGenerateContent();
  const copyToClipboard = useCopy();

  useEffect(() => {
    startTransition(() => {
      const d = loadDraftFromStorage();
      if (d) {
        if (typeof d.idea === "string") setIdea(d.idea);
        if (
          d.platform === "Instagram" ||
          d.platform === "LinkedIn" ||
          d.platform === "X" ||
          d.platform === "Facebook"
        ) {
          setPlatform(d.platform);
        }
        const tones: GenerateRequest["tone"][] = [
          "Professional",
          "Casual",
          "Persuasive",
          "Funny",
          "Inspirational",
        ];
        if (d.tone && tones.includes(d.tone as GenerateRequest["tone"])) {
          setTone(d.tone as GenerateRequest["tone"]);
        }
        if (
          typeof d.language === "string" &&
          (OUTPUT_LANGUAGES as readonly string[]).includes(d.language)
        ) {
          setLanguage(d.language as GenerateRequest["language"]);
        }
        if (d.count === 3 || d.count === 5 || d.count === 7) setCount(d.count);
        if (Array.isArray(d.variations) && d.variations.length) {
          setVariations(
            d.variations.map((v) => (typeof v === "string" ? v : "")),
          );
        }
      }
      setHydrated(true);
    });
  }, [setVariations]);

  useDraftPersistence({
    idea,
    platform,
    tone,
    language,
    count,
    variations,
  });

  const handleGenerate = useCallback(async () => {
    if (!idea.trim()) {
      toast.error("Enter a content idea first.");
      return;
    }
    const payload: GenerateRequest = {
      idea: idea.trim(),
      platform,
      tone,
      language,
      count,
    };
    const next = await generate(payload);
    if (next?.length) {
      appendHistoryEntry({
        id: crypto.randomUUID(),
        createdAt: Date.now(),
        idea: payload.idea,
        platform: payload.platform,
        tone: payload.tone,
        language: payload.language,
        count: payload.count,
        variations: next,
      });
      if (
        typeof window !== "undefined" &&
        window.matchMedia("(max-width: 1023px)").matches
      ) {
        setMobileTab("results");
      }
    }
  }, [idea, platform, tone, language, count, generate]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey) || e.key !== "Enter") return;
      if (e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest("[data-no-hotkey]")) return;
      e.preventDefault();
      void handleGenerate();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleGenerate]);

  const updateVariation = (index: number, value: string) => {
    setVariations((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const inputCard = (
    <Card className="rounded-2xl border-border/60 shadow-sm shadow-black/5 dark:shadow-black/30">
      <CardHeader className="space-y-1">
        <CardTitle className="text-lg font-semibold tracking-tight">
          Create posts
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Describe your idea in plain English (goal, audience, dates, CTA). Pick
          platform, tone, and output language — Postly drafts longer,
          ready-to-edit posts.
        </p>
      </CardHeader>
      <CardContent className="grid gap-6 px-4 pb-6">
        <IdeaExamples
          disabled={isLoading || !hydrated}
          onPick={(text) => {
            setIdea(text);
            if (
              typeof window !== "undefined" &&
              window.matchMedia("(max-width: 1023px)").matches
            ) {
              setMobileTab("input");
            }
          }}
        />
        <PromptInput
          id="content-idea"
          label="Your content idea"
          value={idea}
          onChange={setIdea}
          disabled={isLoading || !hydrated}
          placeholder="Example: “Announce our spring sale (20% off) for email subscribers only, March 1–7. Warm tone, urgency without being pushy, link in bio.” Add product name, dates, and what you want readers to do."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <PlatformSelector
            value={platform}
            onChange={setPlatform}
            disabled={isLoading || !hydrated}
          />
          <ToneSelector
            value={tone}
            onChange={setTone}
            disabled={isLoading || !hydrated}
          />
          <LanguageSelector
            value={language}
            onChange={setLanguage}
            disabled={isLoading || !hydrated}
          />
        </div>
        <VariationCountSelector
          value={count}
          onChange={setCount}
          disabled={isLoading || !hydrated}
        />
        {error ? (
          <div
            role="alert"
            className="flex gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive"
          >
            <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span>{error}</span>
          </div>
        ) : null}
        <div className="hidden flex-col gap-3 lg:flex" data-no-hotkey>
          <GenerateButton
            loading={isLoading}
            disabled={!hydrated}
            onClick={() => void handleGenerate()}
          />
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-xl"
            disabled={isLoading || !idea.trim() || !hydrated}
            onClick={() => void handleGenerate()}
          >
            Regenerate
          </Button>
        </div>
        <p className="hidden text-center text-xs text-muted-foreground lg:block">
          Tip:{" "}
          <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono text-[10px]">
            Ctrl
          </kbd>{" "}
          +{" "}
          <kbd className="rounded border border-border bg-muted px-1 py-0.5 font-mono text-[10px]">
            Enter
          </kbd>{" "}
          to generate
        </p>
      </CardContent>
    </Card>
  );

  const resultsInner = (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Generated</h2>
          <p className="text-sm text-muted-foreground">
            Edit inline — your changes stay when you copy.
          </p>
        </div>
        {variations.length > 0 ? (
          <Button
            type="button"
            variant="secondary"
            className="h-11 shrink-0 rounded-xl"
            onClick={() =>
              void copyToClipboard(
                variations.filter(Boolean).join("\n\n---\n\n"),
              )
            }
          >
            Copy all
          </Button>
        ) : null}
      </div>

      {isLoading ? (
        <div className="grid gap-4">
          {Array.from({ length: count }).map((_, i) => (
            <Card
              key={i}
              className="rounded-2xl border-border/60 p-4 shadow-sm"
            >
              <div className="mb-3 flex items-center justify-between">
                <Skeleton className="h-4 w-28 rounded-md" />
                <Skeleton className="h-8 w-24 rounded-lg" />
              </div>
              <Skeleton className="h-40 w-full rounded-xl" />
              <div className="mt-3 flex justify-between">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-9 w-20 rounded-lg" />
              </div>
            </Card>
          ))}
          <div className="flex items-center justify-center gap-2 py-4 text-sm text-muted-foreground">
            <motion.span
              className="inline-flex size-2 rounded-full bg-primary"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
            Generating variations…
          </div>
        </div>
      ) : variations.length === 0 ? (
        <Card className="flex flex-1 flex-col items-center justify-center rounded-2xl border-dashed border-border/80 bg-muted/20 px-6 py-16 text-center shadow-none">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-muted/60 ring-1 ring-border/60">
            <Layers className="size-7 text-muted-foreground" aria-hidden />
          </div>
          <p className="max-w-sm text-sm font-medium text-foreground">
            No posts yet
          </p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Add your idea (or try an example above) and tap Generate. Postly will
            produce several longer, editable variations tuned to your platform.
          </p>
        </Card>
      ) : (
        <AnimatePresence mode="popLayout">
          <div className="grid gap-4">
            {variations.map((text, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, delay: index * 0.04 }}
              >
                <ContentCard
                  index={index}
                  value={text}
                  onChange={updateVariation}
                  idea={idea}
                  platform={platform}
                  tone={tone}
                  language={language}
                  globalLoading={isLoading}
                />
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      )}
    </div>
  );

  const resultsCard = (
    <Card className="flex min-h-[420px] flex-col rounded-2xl border-border/60 p-4 shadow-sm shadow-black/5 md:p-6 dark:shadow-black/30 lg:min-h-[560px]">
      {resultsInner}
    </Card>
  );

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-6xl flex-1 px-4 pb-28 pt-6 sm:px-6 md:px-8 lg:pb-10 lg:pt-8",
        !hydrated && "opacity-80",
      )}
    >
      <div className="mb-8 flex flex-col gap-2">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/70 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
          <Sparkles className="size-3.5" aria-hidden />
          Postly · Generator
        </div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Postly
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Long-form style social drafts, multiple variations, live edits, and
          one-tap copy — tuned per platform.
        </p>
      </div>

      <div className="hidden gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
        {inputCard}
        {resultsCard}
      </div>

      <div className="lg:hidden">
        <Tabs
          value={mobileTab}
          onValueChange={(v) => setMobileTab(v as MobileTab)}
          className="gap-4"
        >
          <TabsList variant="line" className="h-11 w-full rounded-xl bg-muted/50 p-1">
            <TabsTrigger value="input" className="flex-1 rounded-lg">
              Input
            </TabsTrigger>
            <TabsTrigger value="results" className="flex-1 rounded-lg">
              Results
            </TabsTrigger>
          </TabsList>
          <TabsContent value="input" className="mt-4">
            {inputCard}
          </TabsContent>
          <TabsContent value="results" className="mt-4">
            {resultsCard}
          </TabsContent>
        </Tabs>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border/80 bg-background/90 px-4 py-3 backdrop-blur-md supports-[backdrop-filter]:bg-background/75 lg:hidden pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto grid max-w-6xl gap-2">
          <GenerateButton
            loading={isLoading}
            disabled={!hydrated}
            onClick={() => void handleGenerate()}
            className="flex-1"
          />
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-xl"
            disabled={isLoading || !idea.trim() || !hydrated}
            onClick={() => void handleGenerate()}
          >
            Regenerate
          </Button>
        </div>
      </div>
    </div>
  );
}
