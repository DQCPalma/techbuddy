import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getModule, getModules } from '@/content';
import { ModuleClient } from './_components/module-client';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getModules().map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const mod = getModule((await params).slug);
  return mod ? { title: `${mod.title} — TechBuddy`, description: mod.description } : {};
}

export default async function ModulePage({ params }: Params) {
  const mod = getModule((await params).slug);
  if (!mod) notFound();
  return <ModuleClient module={mod} />;
}
