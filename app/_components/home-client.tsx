'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/techbuddy/header';
import { ModuleCard } from '@/components/techbuddy/module-card';
import { HelpButton } from '@/components/techbuddy/help-button';
import { InstallPrompt } from '@/components/techbuddy/install-prompt';
import { Onboarding } from '@/components/techbuddy/onboarding';
import { Progress } from '@/components/ui/progress';
import { useProgress } from '@/hooks/use-progress';
import { useProfile } from '@/hooks/use-profile';
import { motion } from 'framer-motion';
import { GraduationCap, Search, Sparkles, Trophy } from 'lucide-react';
import type { AppLogoKey } from '@/components/techbuddy/app-logo';

const QUICK_QUESTIONS = [
  'Como mudar o nome a uma pasta?',
  'Como sei se um email ou SMS é burla?',
  'Como passo fotos do telemóvel para o computador?',
];

export interface ModuleSummary {
  slug: string;
  title: string;
  description: string;
  logo: AppLogoKey;
  color: string;
  lessonIds: string[];
}

export function HomeClient({ modules, totalLessons }: { modules: ModuleSummary[]; totalLessons: number }) {
  const router = useRouter();
  const [question, setQuestion] = useState('');
  const { getModuleProgress, getOverallProgress, isModuleCompleted, mounted, progress } = useProgress();
  const { firstName, mounted: profileMounted } = useProfile();
  const overallPct = mounted ? getOverallProgress(totalLessons) : 0;
  const completedCount = mounted ? (progress?.completedLessons?.length ?? 0) : 0;
  const badgeCount = mounted ? (progress?.completedModules?.length ?? 0) : 0;

  const goAsk = (text: string) => {
    const q = text.trim();
    if (!q) {
      router.push('/perguntas');
      return;
    }
    router.push(`/perguntas?q=${encodeURIComponent(q)}&ask=1`);
  };

  const onAskSubmit = (e: FormEvent) => {
    e.preventDefault();
    goAsk(question);
  };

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

        {/* Primary tool: Perguntar ao TechBuddy */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          aria-labelledby="ask-techbuddy-heading"
          className="relative overflow-hidden rounded-2xl border-2 border-primary/35 bg-gradient-to-br from-primary/10 via-card to-card p-5 sm:p-6 mb-8 shadow-[var(--shadow-md)]"
        >
          <div className="mb-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Assistente TechBuddy
            </div>
            <h2 id="ask-techbuddy-heading" className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-foreground">
              Tens uma dúvida? Pergunta ao TechBuddy
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mt-1">
              Pesquisa nas lições e treinos do curso ou faz qualquer pergunta sobre computadores, telemóveis e internet.
            </p>
          </div>
          <form onSubmit={onAskSubmit} className="flex flex-col sm:flex-row gap-2.5">
            <label className="flex-1 flex items-center gap-3 h-14 px-4 rounded-2xl border-2 border-input bg-background/90 focus-within:border-primary transition-colors">
              <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              <input
                type="search"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Escreve a tua dúvida. Ex.: como mudar o nome a uma pasta"
                maxLength={1000}
                aria-label="Perguntar ao TechBuddy"
                className="flex-1 min-w-0 bg-transparent outline-none text-base sm:text-lg text-foreground placeholder:text-muted-foreground"
              />
            </label>
            <button
              type="submit"
              className="h-14 px-6 rounded-2xl bg-primary text-primary-foreground font-semibold inline-flex items-center justify-center gap-2 hover:opacity-90 transition-opacity flex-shrink-0"
            >
              <Sparkles className="w-5 h-5" />
              Perguntar ao TechBuddy
            </button>
          </form>
          <div className="flex flex-wrap items-center gap-2 mt-3.5">
            <span className="text-xs text-muted-foreground">Exemplos:</span>
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => goAsk(q)}
                className="px-3 py-1.5 rounded-full border border-border bg-background/70 text-xs sm:text-sm text-foreground hover:border-primary/50 hover:bg-primary/10 transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </motion.section>

        {/* Module grid */}
        <h2 className="font-display font-bold text-xl mb-4 flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-primary" />
          Módulos do Curso
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {modules.map((mod, idx) => {
            const pct = mounted ? getModuleProgress(mod.lessonIds) : 0;
            return (
              <ModuleCard
                key={mod.slug}
                slug={mod.slug}
                title={mod.title}
                description={mod.description}
                logo={mod.logo}
                color={mod.color}
                lessonsCount={mod.lessonIds.length}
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
