export const dynamic = 'force-dynamic';

import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { LessonClient } from './_components/lesson-client';

export default async function LessonPage({ params }: { params: Promise<{ slug: string; lessonSlug: string }> }) {
  const { slug, lessonSlug } = await params;

  const mod = await prisma.module.findUnique({
    where: { slug },
    include: { lessons: { orderBy: { sortOrder: 'asc' } } },
  });

  if (!mod) notFound();

  const lesson = mod.lessons.find((l: any) => l.slug === lessonSlug);
  if (!lesson) notFound();

  const lessonIndex = mod.lessons.findIndex((l: any) => l.slug === lessonSlug);
  const prevLesson = lessonIndex > 0 ? mod.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < mod.lessons.length - 1 ? mod.lessons[lessonIndex + 1] : null;

  return (
    <LessonClient
      module={JSON.parse(JSON.stringify(mod))}
      lesson={JSON.parse(JSON.stringify(lesson))}
      prevLesson={prevLesson ? JSON.parse(JSON.stringify(prevLesson)) : null}
      nextLesson={nextLesson ? JSON.parse(JSON.stringify(nextLesson)) : null}
    />
  );
}
