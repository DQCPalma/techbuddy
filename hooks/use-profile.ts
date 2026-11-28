'use client';

import { createLocalStore } from '@/lib/local-store';
import { useMounted } from './use-mounted';

export interface Profile {
  firstName: string;
  lastName: string;
}

const store = createLocalStore<Profile | null>('techbuddy-profile', null, (raw) => {
  const p = raw as Profile | null;
  return p?.firstName ? { firstName: String(p.firstName), lastName: String(p.lastName ?? '') } : null;
});

function slug(s: string): string {
  return (s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z]/g, '');
}

const save = (p: Profile) => store.set({ firstName: p.firstName.trim(), lastName: p.lastName.trim() });
const clear = () => store.set(null);

/** The learner's name, stored only in this browser. Used to personalise simulations. */
export function useProfile() {
  const profile = store.useValue();
  const mounted = useMounted();

  const firstName = profile?.firstName ?? '';
  const fullName = profile ? `${profile.firstName} ${profile.lastName}`.trim() : '';
  const initials = profile ? `${profile.firstName[0] ?? ''}${profile.lastName[0] ?? ''}`.toUpperCase() : '';
  const emailLocal = profile ? [slug(profile.firstName), slug(profile.lastName)].filter(Boolean).join('.') : '';
  const email = `${emailLocal || 'utilizador'}@outlook.pt`;

  return { profile, mounted, save, clear, fullName, firstName, initials, email };
}
