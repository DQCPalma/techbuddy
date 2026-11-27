'use client';

import { Header } from '@/components/techbuddy/header';
import { HelpButton } from '@/components/techbuddy/help-button';
import { useProgress } from '@/hooks/use-progress';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronRight, Clock, CheckCircle2, BookOpen, Dumbbell } from 'lucide-react';
import { getScenarios } from '@/lib/sim/scenarios';

interface Lesson {
  id: string;
  slug: string;
  title: string;
  description: string;
  estimatedTime: number;
  sortOrder: number;
}

interface ModuleData {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: Lesson[];
}

export function ModuleClient({ module: mod }: { module: ModuleData }) {
  const { isLessonCompleted, getModuleProgress, mounted } = useProgress();
  const lessons = mod?.lessons ?? [];
  const lessonIds = lessons.map((l: Lesson) => l.id);
  const pct = mounted ? getModuleProgress(mod.slug, lessonIds) : 0;
  const scenarioCount = getScenarios(mod.slug).length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Voltar ao início
        </Link>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl" style={{ backgroundColor: `${mod?.color ?? '#F97316'}18` }}>
              {mod?.icon}
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-display font-bold">{mod?.title}</h1>
              <p className="text-muted-foreground text-sm">{mod?.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-3">
            <Progress value={pct} className="h-2.5 flex-1" />
            <span className="text-sm font-medium text-primary">{pct}%</span>
          </div>
        </motion.div>

        {/* Treino Prático */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-8">
          <Link href={`/modulo/${mod.slug}/treino`} className="block group">
            <div className="relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br from-primary to-orange-400 text-primary-foreground shadow-[var(--shadow-md)] flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <Dumbbell className="w-7 h-7" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-lg leading-tight">Treino Prático</h3>
                <p className="text-sm text-primary-foreground/90">
                  {scenarioCount > 0
                    ? `${scenarioCount} simulações reais para praticares tal como na vida real.`
                    : 'Simulações reais a chegar em breve.'}
                </p>
              </div>
              <ChevronRight className="w-6 h-6 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </motion.div>

        <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          Lições
        </h2>

        <div className="space-y-3">
          {lessons.map((lesson: Lesson, idx: number) => {
            const completed = mounted ? isLessonCompleted(lesson.id) : false;
            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.08 }}
              >
                <Link href={`/modulo/${mod.slug}/licao/${lesson.slug}`} className="block group">
                  <div className="bg-card rounded-xl p-4 border border-border hover:border-primary/30 hover:shadow-[var(--shadow-md)] transition-all flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${completed ? 'bg-green-100 dark:bg-green-950/40' : 'bg-muted'}`}>
                      {completed ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      ) : (
                        <span className="text-sm font-bold text-muted-foreground">{idx + 1}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">{lesson.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{lesson.description}</p>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      <span className="text-xs">{lesson.estimatedTime} min</span>
                      <ChevronRight className="w-4 h-4 group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </main>
      <HelpButton context={`Módulo: ${mod?.title}`} />
    </div>
  );
}
