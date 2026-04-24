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
import { OUTPUT_LANGUAGES } from "@/lib/languages";

export function LanguageSelector({
  value,
  onChange,
  disabled,
}: {
  value: GenerateRequest["language"];
  onChange: (v: GenerateRequest["language"]) => void;
  disabled?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <Label>Output language</Label>
      <Select
        value={value}
        onValueChange={(v) => onChange(v as GenerateRequest["language"])}
        disabled={disabled}
      >
        <SelectTrigger className="h-11 w-full rounded-xl border-border/80">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {OUTPUT_LANGUAGES.map((lang) => (
            <SelectItem key={lang} value={lang}>
              {lang}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
