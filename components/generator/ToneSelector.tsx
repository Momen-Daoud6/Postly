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

const tones: GenerateRequest["tone"][] = [
  "Professional",
  "Casual",
  "Persuasive",
  "Funny",
  "Inspirational",
];

export function ToneSelector({
  value,
  onChange,
  disabled,
}: {
  value: GenerateRequest["tone"];
  onChange: (v: GenerateRequest["tone"]) => void;
  disabled?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <Label>Tone</Label>
      <Select
        value={value}
        onValueChange={(v) => onChange(v as GenerateRequest["tone"])}
        disabled={disabled}
      >
        <SelectTrigger className="h-11 w-full rounded-xl border-border/80">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {tones.map((t) => (
            <SelectItem key={t} value={t}>
              {t}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
