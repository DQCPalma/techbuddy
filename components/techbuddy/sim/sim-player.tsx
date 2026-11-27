'use client';

import { useCallback, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, RotateCcw, Lightbulb, AlertCircle, Target, Trophy, ChevronRight } from 'lucide-react';
import type { SimActionType, SimScenario } from '@/lib/sim/types';
import { SimProvider, typeMatches, type SimContextValue } from './sim-context';
import { getSurface } from './registry';
import { useProfile } from '@/hooks/use-profile';

function renderBold(text: string) {
  return text.replace(/\*\*(.*?)\*\*/g, '<strong class="text-primary">$1</strong>');
}

export function SimPlayer({ scenario, onDone }: { scenario: SimScenario; onDone?: () => void }) {
  const { fullName, firstName, initials, email, mounted } = useProfile();
  const [stepIndex, setStepIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [nudge, setNudge] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [tick, setTick] = useState(0); // force surface remount on reset

  const steps = scenario.steps ?? [];
  const step = completed ? null : steps[stepIndex] ?? null;

  const reset = useCallback(() => {
    setStepIndex(0);
    setCompleted(false);
    setFeedback(null);
    setNudge(null);
    setShowHint(false);
    setTick((t) => t + 1);
  }, []);

  const succeed = useCallback(
    (successMsg: string) => {
      setNudge(null);
      setShowHint(false);
      setFeedback(successMsg);
      setStepIndex((prev) => {
        const next = prev + 1;
        if (next >= steps.length) {
          setCompleted(true);
          onDone?.();
        }
        return next;
      });
    },
    [steps.length, onDone]
  );

  const doNudge = useCallback((msg?: string) => {
    setNudge(msg || 'Ups! Esse não é o sítio certo. Segue a seta laranja a piscar. 👆');
    setTimeout(() => setNudge(null), 2600);
  }, []);

  const ctx: SimContextValue = useMemo(() => {
    const current = completed ? null : steps[stepIndex] ?? null;
    return {
      step: current,
      stepIndex,
      completed,
      isActive: (id: string) => !!current && !completed && current.target === id,
      attempt: (id: string, action: SimActionType, value?: string) => {
        if (completed || !current) return false;
        if (id !== current.target) {
          // Typing in a non-target field must stay silent (no per-keystroke spam).
          if (action !== 'type') doNudge();
          return false;
        }
        if (action !== current.action) {
          // Right element, wrong gesture (e.g. single click where a double click is needed).
          if (current.action === 'dblclick' && action === 'click') {
            doNudge('Quase! Para abrir, faz **duplo clique** (clica duas vezes seguidas).');
          } else {
            doNudge();
          }
          return false;
        }
        if (action === 'type') {
          if (typeMatches(value ?? '', current.expectText)) {
            succeed(current.success);
            return true;
          }
          return false; // keep typing, no punishment
        }
        if (action === 'drag') {
          if ((value ?? '') === current.dropTarget) {
            succeed(current.success);
            return true;
          }
          doNudge('Larga mesmo em cima do sítio destacado.');
          return false;
        }
        succeed(current.success);
        return true;
      },
    };
  }, [completed, steps, stepIndex, doNudge, succeed]);

  const Surface = getSurface(scenario.app);
  const progressPct = Math.round((Math.min(stepIndex, steps.length) / steps.length) * 100);

  return (
    <div className="rounded-2xl border border-border bg-muted/30 p-3 sm:p-4">
      {/* Goal bar */}
      <div className="flex items-start gap-3 mb-3 px-1">
        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
          <Target className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-display font-bold text-base leading-tight">{scenario.title}</h4>
          <p className="text-sm text-muted-foreground">{scenario.goal}</p>
        </div>
        <div className="text-xs font-medium text-muted-foreground whitespace-nowrap pt-1">
          {completed ? steps.length : Math.min(stepIndex + 1, steps.length)}/{steps.length}
        </div>
      </div>

      {/* Progress */}
      <div className="h-1.5 bg-border rounded-full overflow-hidden mb-3 mx-1">
        <motion.div className="h-full bg-primary" animate={{ width: `${progressPct}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
      </div>

      {/* Stage */}
      <div className="relative">
        <SimProvider value={ctx}>
          <Surface
            key={`${scenario.id}-${tick}`}
            scenario={scenario}
            stepIndex={stepIndex}
            fullName={mounted ? fullName : ''}
            firstName={mounted ? firstName : ''}
            initials={mounted ? initials : ''}
            email={mounted ? email : 'utilizador@outlook.pt'}
            onCorrect={() => {}}
            onWrong={doNudge}
            completed={completed}
          />
        </SimProvider>

        {/* Completion overlay */}
        <AnimatePresence>
          {completed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-[2px] rounded-xl"
            >
              <motion.div
                initial={{ scale: 0.85, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-card rounded-2xl p-6 text-center shadow-xl max-w-xs mx-4"
              >
                <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center mx-auto mb-3">
                  <Trophy className="w-7 h-7 text-green-600 dark:text-green-400" />
                </div>
                <p className="font-display font-bold text-lg">Muito bem{firstName ? `, ${firstName}` : ''}! 🎉</p>
                <p className="text-sm text-muted-foreground mt-1">Completaste esta simulação tal como se faz na vida real.</p>
                <button onClick={reset} className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors">
                  <RotateCcw className="w-4 h-4" /> Repetir
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Guidance panel */}
      <div className="mt-3 rounded-xl bg-card border border-border p-4">
        <AnimatePresence mode="wait">
          {completed ? (
            <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-green-600 dark:text-green-400">
              <CheckCircle2 className="w-5 h-5" />
              <p className="text-sm font-medium">Simulação concluída com sucesso!</p>
            </motion.div>
          ) : (
            <motion.div key={stepIndex} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
              {feedback && stepIndex > 0 && (
                <div className="flex items-start gap-2 mb-3 text-green-600 dark:text-green-400">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <p className="text-xs font-medium">{feedback}</p>
                </div>
              )}
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-xs font-bold">
                  {stepIndex + 1}
                </div>
                <div className="flex-1">
                  <p className="text-[15px] font-medium leading-snug" dangerouslySetInnerHTML={{ __html: renderBold(step?.instruction ?? '') }} />
                  <div className="mt-2 flex items-center gap-3">
                    <button onClick={() => setShowHint((s) => !s)} className="inline-flex items-center gap-1.5 text-xs text-primary font-medium hover:underline">
                      <Lightbulb className="w-3.5 h-3.5" /> Preciso de ajuda
                    </button>
                  </div>
                  <AnimatePresence>
                    {showHint && step?.hint && (
                      <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-xs text-muted-foreground mt-2 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-2.5">
                        💡 {step.hint}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Wrong-click nudge */}
        <AnimatePresence>
          {nudge && (
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 flex items-start gap-2 text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/20 rounded-lg p-2.5">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="text-xs font-medium" dangerouslySetInnerHTML={{ __html: renderBold(nudge) }} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
