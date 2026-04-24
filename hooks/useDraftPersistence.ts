"use client";

import { useEffect, useRef } from "react";

const DRAFT_KEY = "asm-draft:v1";

export type DraftSnapshot = {
  idea: string;
  platform: string;
  tone: string;
  /** Added in a later version; missing on older drafts defaults to English in UI. */
  language?: string;
  count: 3 | 5 | 7;
  variations: string[];
};

export function useDraftPersistence(draft: DraftSnapshot) {
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const id = window.setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      } catch {
        /* ignore quota */
      }
    }, 500);
    return () => window.clearTimeout(id);
  }, [draft]);
}

export function loadDraftFromStorage(): Partial<DraftSnapshot> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<DraftSnapshot>;
  } catch {
    return null;
  }
}

export const HISTORY_KEY = "asm-history:v1";

export type HistoryEntry = DraftSnapshot & {
  id: string;
  createdAt: number;
};

export function appendHistoryEntry(entry: HistoryEntry) {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const list: HistoryEntry[] = raw ? JSON.parse(raw) : [];
    list.unshift(entry);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list.slice(0, 50)));
  } catch {
    /* ignore */
  }
}

export function loadHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HistoryEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
