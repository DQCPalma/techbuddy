import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLesson, getModules } from '@/content';
import { LessonClient } from './_components/lesson-client';

type Params = { params: Promise<{ slug: string; lessonSlug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getModules().flatMap((m) => m.lessons.map((l) => ({ slug: m.slug, lessonSlug: l.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, lessonSlug } = await params;
  const found = getLesson(slug, lessonSlug);
  return found ? { title: `${found.lesson.title} — ${found.module.title} — TechBuddy`, description: found.lesson.description } : {};
}

export default async function LessonPage({ params }: Params) {
  const { slug, lessonSlug } = await params;
  const found = getLesson(slug, lessonSlug);
  if (!found) notFound();

  const { module: mod, lesson, prev, next } = found;
  return (
    <LessonClient
      key={`${mod.slug}/${lesson.slug}`}
      module={{ slug: mod.slug, title: mod.title, logo: mod.logo, color: mod.color, lessonSlugs: mod.lessons.map((l) => l.slug) }}
      lesson={lesson}
      prevLesson={prev ? { slug: prev.slug, title: prev.title } : null}
      nextLesson={next ? { slug: next.slug, title: next.title } : null}
    />
  );
}
