import { MODULES } from './modules';
import type { LessonContent, ModuleContent } from './types';

export { GLOSSARY } from './glossary';
export type * from './types';

/** Stable id used to store a lesson's progress in localStorage. */
export function lessonId(moduleSlug: string, lessonSlug: string): string {
  return `${moduleSlug}/${lessonSlug}`;
}

export function getModules(): ModuleContent[] {
  return MODULES;
}

export function getModule(slug: string): ModuleContent | undefined {
  return MODULES.find((m) => m.slug === slug);
}

export function getLesson(
  moduleSlug: string,
  lessonSlug: string,
): { module: ModuleContent; lesson: LessonContent; prev?: LessonContent; next?: LessonContent } | undefined {
  const mod = getModule(moduleSlug);
  if (!mod) return undefined;
  const i = mod.lessons.findIndex((l) => l.slug === lessonSlug);
  if (i === -1) return undefined;
  return { module: mod, lesson: mod.lessons[i], prev: mod.lessons[i - 1], next: mod.lessons[i + 1] };
}

export const TOTAL_LESSONS = MODULES.reduce((n, m) => n + m.lessons.length, 0);
