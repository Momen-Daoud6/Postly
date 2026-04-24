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

const platforms: GenerateRequest["platform"][] = [
  "Instagram",
  "LinkedIn",
  "X",
  "Facebook",
];

export function PlatformSelector({
  value,
  onChange,
  disabled,
}: {
  value: GenerateRequest["platform"];
  onChange: (v: GenerateRequest["platform"]) => void;
  disabled?: boolean;
}) {
  return (
    <div className="grid gap-2">
      <Label>Platform</Label>
      <Select
        value={value}
        onValueChange={(v) => onChange(v as GenerateRequest["platform"])}
        disabled={disabled}
      >
        <SelectTrigger className="h-11 w-full rounded-xl border-border/80">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {platforms.map((p) => (
            <SelectItem key={p} value={p}>
              {p}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
