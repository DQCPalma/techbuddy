'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, RotateCcw, Lightbulb, AlertCircle, Target, Trophy, PlayCircle, FileText, ExternalLink } from 'lucide-react';
import type { SimActionType, SimScenario, SimStep } from '@/lib/sim/types';
import { SimProvider, sameCombo, typeMatches, type SimContextValue } from './sim-context';
import { SURFACES, FallbackSurface } from './registry';
import { useProfile } from '@/hooks/use-profile';
import { RichText } from '@/components/techbuddy/rich-text';

const GESTURE_NAMES: Record<SimActionType, string> = {
  click: 'um **clique** com o botão esquerdo do rato',
  dblclick: 'um **duplo clique** (dois cliques rápidos com o botão esquerdo)',
  rightclick: 'um clique com o **botão direito** do rato',
  longpress: '**carregar e manter premido** durante um instante',
  type: '**escrever** com o teclado',
  key: 'usar o **teclado**',
  drag: '**arrastar** (carregar, mover e largar)',
};

/** Message for "right element, wrong gesture". */
function wrongGestureMessage(expected: SimStep, got: SimActionType): string {
  if (expected.action === 'dblclick' && got === 'click') return 'Quase! Para abrir, faz **duplo clique** (clica duas vezes seguidas, depressa).';
  if (expected.action === 'rightclick') return 'Quase! Aqui é com o **botão direito** do rato.';
  if (expected.action === 'click' && got === 'rightclick') return 'Aqui é com o **botão esquerdo** do rato (o normal).';
  if (expected.action === 'key' && expected.key) return `Agora usa o teclado: carrega em **${expected.key}**.`;
  return `Sítio certo! Mas aqui é preciso ${GESTURE_NAMES[expected.action]}.`;
}

const WRONG_PLACE = 'Esse não é o sítio certo. Lê outra vez a instrução, ou carrega em **Preciso de ajuda**.';

export function SimPlayer({ scenario, onDone }: { scenario: SimScenario; onDone?: () => void }) {
  const { fullName, firstName, initials, email, mounted } = useProfile();
  const [stepIndex, setStepIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [nudge, setNudge] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [mistakes, setMistakes] = useState(0); // wrong attempts on the current step
  const [tick, setTick] = useState(0); // force surface remount on reset
  const nudgeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // A double click first fires two single clicks: wait before calling them wrong.
  const pendingDblNudge = useRef<ReturnType<typeof setTimeout> | null>(null);
  // Clicks right after a click success on the same element (e.g. the 2nd half of a
  // double click the learner didn't need) are ignored, not punished.
  const lastSuccess = useRef<{ id: string; action: SimActionType; at: number } | null>(null);

  const steps = scenario.steps;
  const step = completed ? null : (steps[stepIndex] ?? null);
  const assist = showHint || mistakes >= 2;

  const reset = useCallback(() => {
    setStepIndex(0);
    setCompleted(false);
    setFeedback(null);
    setNudge(null);
    setShowHint(false);
    setMistakes(0);
    setTick((t) => t + 1);
  }, []);

  const succeed = useCallback(
    (id: string, action: SimActionType, successMsg: string) => {
      if (pendingDblNudge.current) clearTimeout(pendingDblNudge.current);
      lastSuccess.current = { id, action, at: Date.now() };
      setNudge(null);
      setShowHint(false);
      setMistakes(0);
      setFeedback(successMsg);
      const next = stepIndex + 1;
      setStepIndex(next);
      if (next >= steps.length) {
        setCompleted(true);
        onDone?.();
      }
    },
    [stepIndex, steps.length, onDone],
  );

  const doNudge = useCallback((msg?: string) => {
    setMistakes((m) => m + 1);
    setNudge(msg || WRONG_PLACE);
    if (nudgeTimer.current) clearTimeout(nudgeTimer.current);
    nudgeTimer.current = setTimeout(() => setNudge(null), 3500);
  }, []);

  const ctx: SimContextValue = useMemo(() => {
    const current = completed ? null : (steps[stepIndex] ?? null);
    const repeatsEarlierStep = (id: string, action: SimActionType) =>
      steps.slice(0, stepIndex).some((s) => s.target === id && s.action === action && action !== 'type');

    return {
      step: current,
      stepIndex,
      completed,
      isActive: (id: string) => assist && !!current && current.target === id,
      attempt: (id: string, action: SimActionType, value?: string) => {
        if (completed || !current) return false;

        const last = lastSuccess.current;
        if (
          last &&
          last.id === id &&
          last.action === 'click' &&
          (action === 'click' || action === 'dblclick') &&
          !(id === current.target && action === current.action) &&
          Date.now() - last.at < 600
        ) {
          return false;
        }

        if (id === current.target && current.action === 'dblclick' && action === 'click') {
          if (pendingDblNudge.current) clearTimeout(pendingDblNudge.current);
          pendingDblNudge.current = setTimeout(() => doNudge(wrongGestureMessage(current, 'click')), 450);
          return false;
        }

        if (id !== current.target) {
          // Redoing an earlier step (e.g. re-opening a menu) is allowed, silently.
          if (repeatsEarlierStep(id, action)) return true;
          // Typing and key presses elsewhere stay silent (no per-keystroke spam).
          if (action !== 'type' && action !== 'key') doNudge();
          return false;
        }

        if (action !== current.action) {
          if (repeatsEarlierStep(id, action)) return true;
          if (action === 'type' || action === 'key') return false;
          doNudge(wrongGestureMessage(current, action));
          return false;
        }

        if (action === 'type') {
          if (typeMatches(value ?? '', current.expectText)) {
            succeed(id, action, current.success);
            return true;
          }
          return false; // keep typing, no punishment
        }
        if (action === 'key') {
          if (current.key && value && sameCombo(value, current.key)) {
            succeed(id, action, current.success);
            return true;
          }
          return false;
        }
        if (action === 'drag') {
          if ((value ?? '') === current.dropTarget) {
            succeed(id, action, current.success);
            return true;
          }
          doNudge('Quase! Larga mesmo em cima do sítio certo.');
          return false;
        }
        succeed(id, action, current.success);
        return true;
      },
    };
  }, [completed, steps, stepIndex, assist, doNudge, succeed]);

  const Surface = SURFACES[scenario.app] ?? FallbackSurface;
  const progressPct = Math.round((Math.min(stepIndex, steps.length) / steps.length) * 100);
  const help = scenario.help ?? [];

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

      {/* Guidance panel: above the app so the instruction is read first.
          Its height must stay stable: if it grows, the app jumps under the mouse. */}
      <div className="relative mb-3 rounded-xl bg-card border border-border p-4 min-h-[124px]">
        {completed ? (
          <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-green-600 dark:text-green-400">
            <CheckCircle2 className="w-5 h-5" />
            <p className="text-sm font-medium">Simulação concluída com sucesso!</p>
          </motion.div>
        ) : (
            <motion.div key={stepIndex} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
              <div className="flex items-start gap-2 mb-2 min-h-5 text-green-600 dark:text-green-400">
                {feedback && stepIndex > 0 && (
                  <>
                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p className="text-sm font-medium">{feedback}</p>
                  </>
                )}
              </div>
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0 text-xs font-bold">
                  {stepIndex + 1}
                </div>
                <div className="flex-1">
                  <p className="text-base font-medium leading-snug">
                    <RichText text={step?.instruction ?? ''} strongClassName="text-primary" />
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <button onClick={() => setShowHint((s) => !s)} className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline">
                      <Lightbulb className="w-4 h-4" /> Preciso de ajuda
                    </button>
                  </div>
                  <AnimatePresence>
                    {assist && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-sm text-muted-foreground mt-2 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-2.5"
                      >
                        💡 {step?.hint ? <RichText text={step.hint} /> : null} O sítio certo está agora assinalado a laranja.
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
        )}

        {/* Wrong-click nudge: floats over the top of the app window so the layout never moves. */}
        <AnimatePresence>
          {nudge && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="absolute left-4 right-4 top-full mt-1 z-40 flex items-start gap-2 text-amber-800 bg-amber-50 border border-amber-300 shadow-lg rounded-lg p-2.5"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="text-sm font-medium">
                <RichText text={nudge} strongClassName="text-primary" />
              </p>
            </motion.div>
          )}
        </AnimatePresence>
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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-30 flex items-center justify-center bg-black/40 backdrop-blur-[2px] rounded-xl">
              <motion.div initial={{ scale: 0.85, y: 10 }} animate={{ scale: 1, y: 0 }} className="bg-card rounded-2xl p-6 text-center shadow-xl max-w-xs mx-4">
                <div className="w-14 h-14 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center mx-auto mb-3">
                  <Trophy className="w-7 h-7 text-green-600 dark:text-green-400" />
                </div>
                <p className="font-display font-bold text-lg">Muito bem{firstName ? `, ${firstName}` : ''}! 🎉</p>
                <p className="text-sm text-muted-foreground mt-1">Terminaste este treino.</p>
                <button onClick={reset} className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80 transition-colors">
                  <RotateCcw className="w-4 h-4" /> Repetir
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Official help */}
      {help.length > 0 && (
        <div className="mt-3 rounded-xl bg-card border border-border p-4">
          <p className="text-sm font-semibold mb-2">Tenho dúvidas: ver como se faz</p>
          <ul className="space-y-1.5">
            {help.map((h) => (
              <li key={h.url}>
                <a href={h.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
                  {h.kind === 'video' ? <PlayCircle className="w-4 h-4 flex-shrink-0" /> : <FileText className="w-4 h-4 flex-shrink-0" />}
                  {h.label}
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
