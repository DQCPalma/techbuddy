'use client';

import { Suspense } from 'react';
import { createLocalStore } from '@/lib/local-store';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '@/components/techbuddy/header';
import { HelpButton } from '@/components/techbuddy/help-button';
import { Onboarding } from '@/components/techbuddy/onboarding';
import { SimPlayer } from '@/components/techbuddy/sim/sim-player';
import { getScenarios } from '@/lib/sim/scenarios';
import type { SimScenario } from '@/lib/sim/types';
import { ArrowLeft, X, Dumbbell, Play, Construction, CheckCircle2 } from 'lucide-react';
import { AppLogo, type AppLogoKey } from '@/components/techbuddy/app-logo';

const DIFF = {
  1: { label: 'Básico', cls: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300' },
  2: { label: 'Intermédio', cls: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300' },
  3: { label: 'Avançado', cls: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' },
} as const;

interface ModuleData { slug: string; title: string; logo: AppLogoKey; color: string; }

// Completed scenario ids, stored only in this browser.
const doneStore = createLocalStore<Record<string, boolean>>('techbuddy-treino-done', {});

function openScenario(id: string) {
  const url = new URL(window.location.href);
  url.searchParams.set('cenario', id);
  window.history.pushState(null, '', url);
}

function closeScenario() {
  const url = new URL(window.location.href);
  url.searchParams.delete('cenario');
  window.history.replaceState(null, '', url);
}

export function TreinoClient({ module: mod }: { module: ModuleData }) {
  const scenarios = getScenarios(mod.slug);
  const done = doneStore.useValue();

  return (
    <div className="min-h-screen bg-background">
      <Onboarding />
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <Link href={`/modulo/${mod.slug}`} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> <AppLogo app={mod.logo} color={mod.color} alt="" className="w-5 h-5" /> {mod.title}
        </Link>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-display font-bold">Treino Prático</h1>
              <p className="text-muted-foreground text-sm">Pratica tarefas do dia a dia com instruções passo a passo.</p>
            </div>
          </div>
        </motion.div>

        {scenarios.length === 0 ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center">
            <Construction className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-display font-bold text-lg">Treinos a chegar em breve</h3>
            <p className="text-muted-foreground text-sm mt-1 max-w-sm mx-auto">
              As simulações reais deste módulo estão a ser preparadas. Já podes experimentar os módulos de <strong>Outlook</strong> e <strong>Windows</strong>.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {scenarios.map((sc, idx) => {
              const d = DIFF[sc.difficulty];
              const isDone = done[sc.id];
              return (
                <motion.button
                  key={sc.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => openScenario(sc.id)}
                  className="w-full text-left bg-card rounded-xl p-4 border border-border hover:border-primary/40 hover:shadow-[var(--shadow-md)] transition-all flex items-center gap-4 group"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${isDone ? 'bg-green-100 dark:bg-green-950/40' : 'bg-primary/10'}`}>
                    {isDone ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <span className="text-sm font-bold text-primary">{idx + 1}</span>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{sc.title}</h3>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${d.cls}`}>{d.label}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{sc.goal}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium flex-shrink-0 group-hover:opacity-90">
                    <Play className="w-3.5 h-3.5" /> {isDone ? 'Repetir' : 'Treinar'}
                  </span>
                </motion.button>
              );
            })}
          </div>
        )}
      </main>

      <Suspense>
        <ScenarioModal scenarios={scenarios} />
      </Suspense>
      <HelpButton context={`Treino prático do módulo: ${mod.title}`} />
    </div>
  );
}

function ScenarioModal({ scenarios }: { scenarios: SimScenario[] }) {
  const id = useSearchParams().get('cenario');
  const active = scenarios.find((scenario) => scenario.id === id);
  const markDone = (id: string) => doneStore.set((prev) => (prev[id] ? prev : { ...prev, [id]: true }));

  return (
      <AnimatePresence>
        {active && (
          <motion.div
            key={active.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm overflow-y-auto"
            onClick={closeScenario}
          >
            <div className="min-h-full flex items-start justify-center p-3 sm:p-6">
              <motion.div
                initial={{ scale: 0.96, y: 16 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.96, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-6xl bg-background rounded-2xl shadow-2xl my-auto"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-border">
                  <h3 className="font-display font-bold text-base truncate pr-2">{active.title}</h3>
                  <button onClick={closeScenario} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground" aria-label="Fechar">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="p-3 sm:p-4">
                  <SimPlayer key={active.id} scenario={active} onDone={() => markDone(active.id)} />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
  );
}
