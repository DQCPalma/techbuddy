'use client';

import { Header } from '@/components/techbuddy/header';
import { ModuleCard } from '@/components/techbuddy/module-card';
import { HelpButton } from '@/components/techbuddy/help-button';
import { InstallPrompt } from '@/components/techbuddy/install-prompt';
import { Onboarding } from '@/components/techbuddy/onboarding';
import { Progress } from '@/components/ui/progress';
import { useProgress } from '@/hooks/use-progress';
import { useProfile } from '@/hooks/use-profile';
import { motion } from 'framer-motion';
import { GraduationCap, Sparkles, Trophy } from 'lucide-react';

interface Module {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  sortOrder: number;
  lessons: { id: string; slug: string; sortOrder: number }[];
}

export function HomeClient({ modules, totalLessons }: { modules: Module[]; totalLessons: number }) {
  const { getModuleProgress, getOverallProgress, isModuleCompleted, mounted, progress } = useProgress();
  const { firstName, mounted: profileMounted } = useProfile();
  const overallPct = mounted ? getOverallProgress(totalLessons) : 0;
  const completedCount = mounted ? (progress?.completedLessons?.length ?? 0) : 0;
  const badgeCount = mounted ? (progress?.completedModules?.length ?? 0) : 0;

  return (
    <div className="min-h-screen bg-background">
      <Onboarding />
      <Header />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Aprendizagem ao teu ritmo
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mb-3">
            {profileMounted && firstName ? (
              <>Olá, <span className="text-primary">{firstName}</span>! 👋</>
            ) : (
              <>Bem-vindo(a) ao <span className="text-primary">TechBuddy</span></>
            )}
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            O teu guia para o mundo digital. Aprende a usar o computador com lições práticas, interativas e ao teu ritmo.
          </p>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="bg-card rounded-2xl border border-border p-5 mb-8 shadow-[var(--shadow-sm)]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Progresso geral</span>
                <span className="text-sm font-bold text-primary">{overallPct}%</span>
              </div>
              <Progress value={overallPct} className="h-3" />
            </div>
            <div className="flex gap-6 sm:gap-4 sm:border-l sm:border-border sm:pl-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">{completedCount}</p>
                <p className="text-xs text-muted-foreground">Lições</p>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-1 justify-center">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <p className="text-2xl font-bold text-foreground">{badgeCount}</p>
                </div>
                <p className="text-xs text-muted-foreground">Badges</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Module grid */}
        <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-primary" />
          Módulos do Curso
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(modules ?? []).map((mod: Module, idx: number) => {
            const lessonIds = (mod?.lessons ?? []).map((l: any) => l?.id);
            const pct = mounted ? getModuleProgress(mod.slug, lessonIds) : 0;
            return (
              <ModuleCard
                key={mod.id}
                slug={mod.slug}
                title={mod.title}
                description={mod.description}
                icon={mod.icon}
                color={mod.color}
                lessonsCount={mod?.lessons?.length ?? 0}
                progressPercent={pct}
                isCompleted={mounted ? isModuleCompleted(mod.slug) : false}
                index={idx}
              />
            );
          })}
        </div>
      </main>
      <HelpButton context="Página inicial do TechBuddy" />
      <InstallPrompt />
    </div>
  );
}
