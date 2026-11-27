'use client';

import { useSyncExternalStore } from 'react';

/**
 * A tiny shared store backed by localStorage.
 *
 * Every component that reads the same store sees the same value and re-renders
 * when it changes, including changes made in other tabs. During SSR and the
 * first client render it returns `fallback`, so hydration stays deterministic.
 */
export function createLocalStore<T>(key: string, fallback: T, parse: (raw: unknown) => T = (raw) => raw as T) {
  let cache: T | undefined;
  const listeners = new Set<() => void>();

  function get(): T {
    if (cache !== undefined) return cache;
    try {
      const raw = localStorage.getItem(key);
      cache = raw == null ? fallback : parse(JSON.parse(raw));
    } catch {
      cache = fallback;
    }
    return cache;
  }

  function set(next: T | ((prev: T) => T)) {
    const value = typeof next === 'function' ? (next as (prev: T) => T)(get()) : next;
    if (Object.is(value, cache)) return;
    cache = value;
    try {
      if (value === fallback) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or disabled: keep the in-memory value.
    }
    listeners.forEach((l) => l());
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key !== key && e.key !== null) return;
      cache = undefined;
      listener();
    };
    window.addEventListener('storage', onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener('storage', onStorage);
    };
  }

  function useValue(): T {
    return useSyncExternalStore(subscribe, get, () => fallback);
  }

  return { get, set, useValue };
}
