'use client';

import { createLocalStore } from '@/lib/local-store';
import { useMounted } from './use-mounted';

interface ProgressData {
  /** Lesson ids, see `lessonId()` in `@/content`. */
  completedLessons: string[];
  quizScores: Record<string, number>;
  completedModules: string[];
  badges: string[];
}

const EMPTY: ProgressData = { completedLessons: [], quizScores: {}, completedModules: [], badges: [] };

const store = createLocalStore<ProgressData>('techbuddy-progress', EMPTY, (raw) => ({ ...EMPTY, ...(raw as Partial<ProgressData>) }));

function completeLesson(id: string) {
  store.set((p) => (p.completedLessons.includes(id) ? p : { ...p, completedLessons: [...p.completedLessons, id] }));
}

function setQuizScore(id: string, score: number) {
  store.set((p) => ({ ...p, quizScores: { ...p.quizScores, [id]: score } }));
}

function completeModule(moduleSlug: string) {
  store.set((p) =>
    p.completedModules.includes(moduleSlug)
      ? p
      : { ...p, completedModules: [...p.completedModules, moduleSlug], badges: [...p.badges, `badge-${moduleSlug}`] },
  );
}

function resetProgress() {
  store.set(EMPTY);
}

/** Learning progress, stored only in this browser. */
export function useProgress() {
  const progress = store.useValue();
  const mounted = useMounted();

  const isLessonCompleted = (id: string) => progress.completedLessons.includes(id);
  const isModuleCompleted = (moduleSlug: string) => progress.completedModules.includes(moduleSlug);
  const getModuleProgress = (lessonIds: string[]) =>
    lessonIds.length ? Math.round((lessonIds.filter(isLessonCompleted).length / lessonIds.length) * 100) : 0;
  const getOverallProgress = (totalLessons: number) =>
    totalLessons ? Math.round((progress.completedLessons.length / totalLessons) * 100) : 0;

  return {
    progress,
    mounted,
    completeLesson,
    setQuizScore,
    completeModule,
    isLessonCompleted,
    isModuleCompleted,
    getModuleProgress,
    getOverallProgress,
    resetProgress,
  };
}
