'use client';

import { useState, useEffect, useCallback } from 'react';

interface ProgressData {
  completedLessons: string[];
  quizScores: Record<string, number>;
  completedModules: string[];
  badges: string[];
}

const STORAGE_KEY = 'techbuddy-progress';

function getDefaultProgress(): ProgressData {
  return { completedLessons: [], quizScores: {}, completedModules: [], badges: [] };
}

function loadProgress(): ProgressData {
  if (typeof window === 'undefined') return getDefaultProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    return JSON.parse(raw) as ProgressData;
  } catch {
    return getDefaultProgress();
  }
}

function saveProgress(data: ProgressData) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressData>(getDefaultProgress);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setMounted(true);
  }, []);

  const completeLesson = useCallback((lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId)) return prev;
      const next = { ...prev, completedLessons: [...prev.completedLessons, lessonId] };
      saveProgress(next);
      return next;
    });
  }, []);

  const setQuizScore = useCallback((lessonId: string, score: number) => {
    setProgress((prev) => {
      const next = { ...prev, quizScores: { ...(prev.quizScores ?? {}), [lessonId]: score } };
      saveProgress(next);
      return next;
    });
  }, []);

  const completeModule = useCallback((moduleSlug: string) => {
    setProgress((prev) => {
      if (prev.completedModules.includes(moduleSlug)) return prev;
      const next = {
        ...prev,
        completedModules: [...prev.completedModules, moduleSlug],
        badges: [...prev.badges, `badge-${moduleSlug}`],
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const isLessonCompleted = useCallback((lessonId: string) => {
    return progress.completedLessons?.includes(lessonId) ?? false;
  }, [progress.completedLessons]);

  const isModuleCompleted = useCallback((moduleSlug: string) => {
    return progress.completedModules?.includes(moduleSlug) ?? false;
  }, [progress.completedModules]);

  const getModuleProgress = useCallback((moduleSlug: string, lessonIds: string[]) => {
    if (!lessonIds?.length) return 0;
    const completed = lessonIds.filter((id: string) => progress.completedLessons?.includes(id) ?? false).length;
    return Math.round((completed / lessonIds.length) * 100);
  }, [progress.completedLessons]);

  const getOverallProgress = useCallback((totalLessons: number) => {
    if (!totalLessons) return 0;
    return Math.round(((progress.completedLessons?.length ?? 0) / totalLessons) * 100);
  }, [progress.completedLessons]);

  const resetProgress = useCallback(() => {
    const def = getDefaultProgress();
    setProgress(def);
    saveProgress(def);
  }, []);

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
