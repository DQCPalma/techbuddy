'use client';

import { useState } from 'react';
import { Header } from '@/components/techbuddy/header';
import { HelpButton } from '@/components/techbuddy/help-button';
import { Quiz } from '@/components/techbuddy/quiz';
import { Confetti } from '@/components/techbuddy/confetti';
import { useProgress } from '@/hooks/use-progress';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, Clock, Lightbulb, BookOpen, Dumbbell } from 'lucide-react';
import { AppLogo, type AppLogoKey } from '@/components/techbuddy/app-logo';
import { getScenarios } from '@/lib/sim/scenarios';
import { lessonId, type LessonContent } from '@/content';
import { RichText } from '@/components/techbuddy/rich-text';

interface ModuleData {
  slug: string;
  title: string;
  logo: AppLogoKey;
  color: string;
  lessonSlugs: string[];
}

interface NavLesson {
  slug: string;
  title: string;
}

export function LessonClient({
  module: mod,
  lesson,
  prevLesson,
  nextLesson,
}: {
  module: ModuleData;
  lesson: LessonContent;
  prevLesson: NavLesson | null;
  nextLesson: NavLesson | null;
}) {
  const { completeLesson, setQuizScore, completeModule, isLessonCompleted, mounted } = useProgress();
  const [showConfetti, setShowConfetti] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  const id = lessonId(mod.slug, lesson.slug);
  const sections = lesson.sections;
  const quizQuestions = lesson.quiz;
  const moduleHasTraining = getScenarios(mod.slug).length > 0;
  const alreadyDone = mounted ? isLessonCompleted(id) : false;

  // Celebrate only the first time a lesson is completed.
  const finishLesson = () => {
    if (isLessonCompleted(id)) return;
    completeLesson(id);
    setShowConfetti(true);
    setJustCompleted(true);
    setTimeout(() => setShowConfetti(false), 4000);

    // Completing the last remaining lesson completes the module.
    const allDone = mod.lessonSlugs.every((s) => s === lesson.slug || isLessonCompleted(lessonId(mod.slug, s)));
    if (allDone) completeModule(mod.slug);
  };

  const handleQuizComplete = (score: number) => {
    setQuizScore(id, score);
    finishLesson();
  };

  return (
    <div className="min-h-screen bg-background">
      <Confetti active={showConfetti} />
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <Link
          href={`/modulo/${mod.slug}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> <AppLogo app={mod.logo} color={mod.color} alt="" className="w-5 h-5" /> {mod.title}
        </Link>

        {/* Title */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-display font-bold tracking-tight mb-2">{lesson.title}</h1>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1"><Clock className="w-4 h-4" /> {lesson.estimatedTime} min</div>
            {alreadyDone && <span className="text-green-500 font-medium">✓ Concluída</span>}
          </div>
        </motion.div>

        {/* Content sections */}
        <div className="space-y-4 mb-8">
          {sections.map((sec, idx) => (
            <motion.div key={idx} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.08 }}>
              {sec.type === 'tip' ? (
                <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm"><RichText text={sec.content} /></p>
                </div>
              ) : (
                <div className="bg-card rounded-xl p-5 border border-border">
                  <p className="text-base leading-relaxed"><RichText text={sec.content} strongClassName="text-foreground" /></p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Treino Prático (simulações reais) */}
        {moduleHasTraining && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mb-8">
            <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
              <Dumbbell className="w-5 h-5 text-primary" />
              Treino Prático
            </h2>
            <Link href={`/modulo/${mod.slug}/treino`} className="block group">
              <div className="rounded-2xl p-5 bg-gradient-to-br from-primary to-orange-400 text-primary-foreground shadow-[var(--shadow-md)] flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center flex-shrink-0">
                  <Dumbbell className="w-7 h-7" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-bold text-lg leading-tight">Pratica numa simulação real</p>
                  <p className="text-sm text-primary-foreground/90">Experimenta tal e qual como na vida real, dentro da aplicação — com o teu nome.</p>
                </div>
                <ChevronRight className="w-6 h-6 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>
        )}

        {/* Quiz */}
        {quizQuestions.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mb-8">
            <h2 className="font-display font-bold text-lg mb-3 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Testa os teus conhecimentos
            </h2>
            <Quiz questions={quizQuestions} onComplete={handleQuizComplete} />
          </motion.div>
        )}

        {quizQuestions.length === 0 && !alreadyDone && (
          <button
            onClick={finishLesson}
            className="mb-8 w-full px-4 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            Concluir lição
          </button>
        )}

        {/* Celebration */}
        {justCompleted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-2xl p-6 text-center border border-green-200 dark:border-green-800 mb-8"
          >
            <p className="text-4xl mb-2">🎉</p>
            <h3 className="font-display font-bold text-xl text-green-700 dark:text-green-400">Parabéns!</h3>
            <p className="text-sm text-green-600 dark:text-green-500 mt-1">Concluíste esta lição com sucesso. Continua assim!</p>
          </motion.div>
        )}

        {/* Nav */}
        <div className="flex items-center justify-between pt-4 border-t border-border">
          {prevLesson ? (
            <Link
              href={`/modulo/${mod.slug}/licao/${prevLesson.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Anterior
            </Link>
          ) : <div />}
          {nextLesson ? (
            <Link
              href={`/modulo/${mod.slug}/licao/${nextLesson.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Próxima lição <ChevronRight className="w-4 h-4" />
            </Link>
          ) : (
            <Link
              href={`/modulo/${mod.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Voltar ao módulo <ChevronRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </main>
      <HelpButton context={`Módulo: ${mod.title}. Lição: ${lesson.title}. ${lesson.description}`} />
    </div>
  );
}
