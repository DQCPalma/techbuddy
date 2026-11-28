'use client';

import { createContext, useContext } from 'react';
import type { SimActionType, SimStep } from '@/lib/sim/types';

export interface SimContextValue {
  step: SimStep | null;
  stepIndex: number;
  completed: boolean;
  /**
   * True when `id` is the current target AND the learner asked for help (or
   * failed twice). Surfaces use it to draw the highlight ring. By default
   * nothing is highlighted, like in the real app.
   */
  isActive: (id: string) => boolean;
  /**
   * Report an interaction. Returns true when the surface should perform the
   * effect: either it satisfied the current step, or it repeats an earlier
   * step (e.g. re-opening a context menu the learner closed by accident).
   */
  attempt: (id: string, action: SimActionType, value?: string) => boolean;
}

const SimContext = createContext<SimContextValue | null>(null);

export function useSim(): SimContextValue {
  const ctx = useContext(SimContext);
  if (!ctx) {
    // Safe fallback so surfaces never crash outside a player.
    return { step: null, stepIndex: 0, completed: false, isActive: () => false, attempt: () => false };
  }
  return ctx;
}

export const SimProvider = SimContext.Provider;

export function normalizeText(s: string): string {
  return (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function typeMatches(value: string, expect?: string): boolean {
  const v = normalizeText(value);
  if (!expect) return v.length >= 2;
  return v.includes(normalizeText(expect));
}

const KEY_NAMES: Record<string, string> = { ' ': 'Space', Esc: 'Escape', Del: 'Delete' };

/**
 * Canonical name for a keyboard event: modifiers in the order Ctrl, Alt, Shift,
 * then the key ("Ctrl+C", "Ctrl+Shift+N", "Enter", "F2", "Delete").
 * Returns null for a bare modifier press.
 */
export function keyCombo(e: { key: string; ctrlKey: boolean; metaKey?: boolean; altKey: boolean; shiftKey: boolean }): string | null {
  if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return null;
  let key = KEY_NAMES[e.key] ?? e.key;
  if (key.length === 1) key = key.toUpperCase();
  const mods = [(e.ctrlKey || e.metaKey) && 'Ctrl', e.altKey && 'Alt', e.shiftKey && key.length > 1 && 'Shift'].filter(Boolean);
  // Shift+letter is just a capital letter; only keep Shift for named keys or with Ctrl/Alt.
  if (e.shiftKey && key.length === 1 && (e.ctrlKey || e.metaKey || e.altKey)) mods.push('Shift');
  return [...mods, key].join('+');
}

export function sameCombo(a: string, b: string): boolean {
  const norm = (s: string) =>
    s
      .split('+')
      .map((p) => p.trim().toLowerCase())
      .sort()
      .join('+');
  return norm(a) === norm(b);
}
