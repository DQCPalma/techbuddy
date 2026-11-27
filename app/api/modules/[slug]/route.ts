export const dynamic = 'force-dynamic';

import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  try {
    const mod = await prisma.module.findUnique({
      where: { slug },
      include: {
        lessons: {
          orderBy: { sortOrder: 'asc' },
        },
      },
    });
    if (!mod) return NextResponse.json({ error: 'Módulo não encontrado' }, { status: 404 });
    return NextResponse.json(mod);
  } catch (error: any) {
    console.error('Error fetching module:', error);
    return NextResponse.json({ error: 'Erro ao carregar módulo' }, { status: 500 });
  }
}
