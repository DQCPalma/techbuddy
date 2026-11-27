export const dynamic = 'force-dynamic';

import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const modules = await prisma.module.findMany({
      orderBy: { sortOrder: 'asc' },
      include: { lessons: { select: { id: true, slug: true, sortOrder: true }, orderBy: { sortOrder: 'asc' } } },
    });
    return NextResponse.json(modules);
  } catch (error: any) {
    console.error('Error fetching modules:', error);
    return NextResponse.json({ error: 'Erro ao carregar módulos' }, { status: 500 });
  }
}
