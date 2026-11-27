'use client';

import { createContext, useContext } from 'react';
import type { SimActionType, SimStep } from '@/lib/sim/types';

export interface SimContextValue {
  step: SimStep | null;
  stepIndex: number;
  completed: boolean;
  isActive: (id: string) => boolean;
  // Report an interaction. Returns true if it satisfied the current step.
  attempt: (id: string, action: SimActionType, value?: string) => boolean;
}

const SimContext = createContext<SimContextValue | null>(null);

export function useSim(): SimContextValue {
  const ctx = useContext(SimContext);
  if (!ctx) {
    // Safe fallback so surfaces never crash outside a player.
    return {
      step: null,
      stepIndex: 0,
      completed: false,
      isActive: () => false,
      attempt: () => false,
    };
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
