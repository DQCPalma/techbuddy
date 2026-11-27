'use client';

import { useState, useEffect, useCallback } from 'react';

export interface Profile {
  firstName: string;
  lastName: string;
}

const STORAGE_KEY = 'techbuddy-profile';

function load(): Profile | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Profile;
    if (p?.firstName) return p;
    return null;
  } catch {
    return null;
  }
}

function slug(s: string): string {
  return (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
}

export function useProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setProfile(load());
    setMounted(true);
  }, []);

  const save = useCallback((p: Profile) => {
    const clean: Profile = {
      firstName: (p.firstName ?? '').trim(),
      lastName: (p.lastName ?? '').trim(),
    };
    setProfile(clean);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    } catch {
      // ignore
    }
  }, []);

  const clear = useCallback(() => {
    setProfile(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const fullName = profile ? `${profile.firstName} ${profile.lastName}`.trim() : '';
  const firstName = profile?.firstName ?? '';
  const initials = profile
    ? `${(profile.firstName?.[0] ?? '').toUpperCase()}${(profile.lastName?.[0] ?? '').toUpperCase()}`
    : '';
  const emailLocal = profile ? [slug(profile.firstName), slug(profile.lastName)].filter(Boolean).join('.') : 'utilizador';
  const email = `${emailLocal || 'utilizador'}@outlook.pt`;

  return { profile, mounted, save, clear, fullName, firstName, initials, email };
}
