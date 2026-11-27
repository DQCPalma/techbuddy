export const dynamic = 'force-dynamic';

import { prisma } from '@/lib/prisma';
import { HomeClient } from './_components/home-client';

export default async function HomePage() {
  const modules = await prisma.module.findMany({
    orderBy: { sortOrder: 'asc' },
    include: {
      lessons: { select: { id: true, slug: true, sortOrder: true }, orderBy: { sortOrder: 'asc' } },
    },
  });

  const totalLessons = modules.reduce((acc: number, m: any) => acc + (m?.lessons?.length ?? 0), 0);

  return <HomeClient modules={JSON.parse(JSON.stringify(modules))} totalLessons={totalLessons} />;
}
