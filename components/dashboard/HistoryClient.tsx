"use client";

import { startTransition, useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { HistoryEntry } from "@/hooks/useDraftPersistence";
import { loadHistory } from "@/hooks/useDraftPersistence";

export function HistoryClient() {
  const [items, setItems] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    startTransition(() => {
      setItems(loadHistory());
    });
  }, []);

  if (items.length === 0) {
    return (
      <Card className="rounded-2xl border-dashed border-border/80 bg-muted/15">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">No history yet</CardTitle>
          <p className="text-sm text-muted-foreground">
            Generations are saved on this device after each successful run. Open
            the generator and create your first batch.
          </p>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="grid gap-4">
      {items.map((entry) => (
        <Card
          key={entry.id}
          className="rounded-2xl border-border/60 shadow-sm transition-shadow hover:shadow-md"
        >
          <CardHeader className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="rounded-lg">
                {entry.platform}
              </Badge>
              <Badge variant="outline" className="rounded-lg">
                {entry.tone}
              </Badge>
              <Badge variant="outline" className="rounded-lg font-normal">
                {entry.language ?? "English"}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {new Date(entry.createdAt).toLocaleString(undefined, {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </span>
            </div>
            <CardTitle className="text-base font-medium leading-snug">
              {entry.idea}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              {entry.variations.length} variations
            </p>
            <Separator />
            <ul className="grid gap-3 text-sm text-muted-foreground">
              {entry.variations.slice(0, 3).map((v, i) => (
                <li
                  key={`${entry.id}-${i}`}
                  className="rounded-xl border border-border/50 bg-muted/20 p-3 text-foreground/90"
                >
                  <span className="mb-1 block text-xs font-medium text-muted-foreground">
                    Variation {i + 1}
                  </span>
                  <span className="line-clamp-4 whitespace-pre-wrap">{v}</span>
                </li>
              ))}
              {entry.variations.length > 3 ? (
                <li className="text-xs text-muted-foreground">
                  +{entry.variations.length - 3} more in this session…
                </li>
              ) : null}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
