export const dynamic = 'force-dynamic';

import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { ModuleClient } from './_components/module-client';

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const mod = await prisma.module.findUnique({
    where: { slug },
    include: { lessons: { orderBy: { sortOrder: 'asc' } } },
  });

  if (!mod) notFound();

  return <ModuleClient module={JSON.parse(JSON.stringify(mod))} />;
}
