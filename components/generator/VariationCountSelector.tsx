"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import type { GenerateRequest } from "@/lib/schemas";

const counts: GenerateRequest["count"][] = [3, 5, 7];

export function VariationCountSelector({
  value,
  onChange,
  disabled,
}: {
  value: GenerateRequest["count"];
  onChange: (v: GenerateRequest["count"]) => void;
  disabled?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <Label>Variations</Label>
      <Select
        value={String(value)}
        onValueChange={(v) => onChange(Number(v) as GenerateRequest["count"])}
        disabled={disabled}
      >
        <SelectTrigger className="h-11 w-full rounded-xl border-border/80">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {counts.map((c) => (
            <SelectItem key={c} value={String(c)}>
              {c} posts
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
