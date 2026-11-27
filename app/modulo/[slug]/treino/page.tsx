export const dynamic = 'force-dynamic';

import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { TreinoClient } from './_components/treino-client';

export default async function TreinoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const mod = await prisma.module.findUnique({ where: { slug } });
  if (!mod) notFound();
  return <TreinoClient module={JSON.parse(JSON.stringify(mod))} />;
}
