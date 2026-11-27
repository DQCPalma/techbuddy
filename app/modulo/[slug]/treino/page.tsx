import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getModule, getModules } from '@/content';
import { TreinoClient } from './_components/treino-client';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getModules().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const mod = getModule((await params).slug);
  return mod ? { title: `Treino Prático: ${mod.title} — TechBuddy` } : {};
}

export default async function TreinoPage({ params }: Params) {
  const mod = getModule((await params).slug);
  if (!mod) notFound();
  return <TreinoClient module={{ slug: mod.slug, title: mod.title, logo: mod.logo, color: mod.color }} />;
}
