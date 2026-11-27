export const dynamic = 'force-dynamic';

import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const terms = await prisma.glossaryTerm.findMany({ orderBy: { term: 'asc' } });
    return NextResponse.json(terms);
  } catch (error: any) {
    console.error('Error fetching glossary:', error);
    return NextResponse.json({ error: 'Erro ao carregar glossário' }, { status: 500 });
  }
}
