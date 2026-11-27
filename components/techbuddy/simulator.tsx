'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, MousePointer2, CheckCircle2, RotateCcw } from 'lucide-react';

interface SimStep {
  id: number;
  instruction: string;
  targetId: string;
  highlightArea: { x: number; y: number; width: number; height: number };
  feedback: string;
}

interface SimulatorProps {
  title: string;
  description?: string;
  steps: SimStep[];
  onComplete: () => void;
}

export function Simulator({ title, description, steps, onComplete }: SimulatorProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [completed, setCompleted] = useState(false);

  const safeSteps = steps ?? [];
  const step = safeSteps[currentStep];

  const handleClick = () => {
    if (!step || completed) return;
    setShowFeedback(true);
  };

  const nextStep = () => {
    setShowFeedback(false);
    if (currentStep >= safeSteps.length - 1) {
      setCompleted(true);
      onComplete?.();
    } else {
      setCurrentStep((p) => p + 1);
    }
  };

  const reset = () => {
    setCurrentStep(0);
    setShowFeedback(false);
    setCompleted(false);
  };

  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      <div className="bg-muted/50 px-5 py-3 border-b border-border flex items-center justify-between">
        <div>
          <h4 className="font-display font-bold text-base">{title}</h4>
          {description && <p className="text-xs text-muted-foreground">{description}</p>}
        </div>
        <div className="text-xs text-muted-foreground font-medium">
          Passo {Math.min(currentStep + 1, safeSteps.length)}/{safeSteps.length}
        </div>
      </div>

      {/* Simulated interface area */}
      <div className="relative bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 aspect-video min-h-[260px] cursor-pointer" onClick={handleClick}>
        {/* Simulated UI skeleton */}
        <div className="absolute inset-0 p-4">
          {/* Fake title bar */}
          <div className="h-8 bg-white/60 dark:bg-white/10 rounded-lg mb-3 flex items-center px-3 gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <div className="flex-1 h-4 bg-slate-200 dark:bg-slate-700 rounded ml-3" />
          </div>
          {/* Fake sidebar */}
          <div className="flex gap-3 h-[calc(100%-2.75rem)]">
            <div className="w-1/5 bg-white/40 dark:bg-white/5 rounded-lg p-2 space-y-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-4 bg-slate-200/80 dark:bg-slate-600/40 rounded" />
              ))}
            </div>
            <div className="flex-1 bg-white/40 dark:bg-white/5 rounded-lg p-3 space-y-3">
              {[70, 85, 65, 90].map((w, i) => (
                <div key={i} className="h-5 bg-slate-200/60 dark:bg-slate-600/30 rounded" style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        </div>

        {/* Highlight area */}
        {step && !completed && !showFeedback && (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute border-3 border-primary rounded-xl"
            style={{
              left: `${step.highlightArea.x}%`,
              top: `${step.highlightArea.y}%`,
              width: `${step.highlightArea.width}%`,
              height: `${step.highlightArea.height}%`,
              borderWidth: 3,
              boxShadow: '0 0 0 4000px rgba(0,0,0,0.3)',
            }}
          >
            <div className="absolute -top-1 -right-1 animate-pulse-ring">
              <MousePointer2 className="w-6 h-6 text-primary drop-shadow-lg" />
            </div>
          </motion.div>
        )}

        {/* Completed overlay */}
        {completed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
            <div className="bg-card rounded-2xl p-6 text-center shadow-lg">
              <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-2" />
              <p className="font-display font-bold text-lg">Simulação concluída!</p>
              <button onClick={reset} className="mt-3 inline-flex items-center gap-2 text-sm text-primary hover:underline">
                <RotateCcw className="w-4 h-4" /> Repetir
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Instruction / Feedback bar */}
      <div className="px-5 py-4 border-t border-border">
        <AnimatePresence mode="wait">
          {showFeedback && step ? (
            <motion.div key="feedback" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <p className="text-sm text-green-700 dark:text-green-400 font-medium">{step.feedback}</p>
                  <button
                    onClick={nextStep}
                    className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    {currentStep >= safeSteps.length - 1 ? 'Concluir' : 'Próximo passo'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : !completed && step ? (
            <motion.div key="instruction" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-xs font-bold text-primary">{(currentStep ?? 0) + 1}</span>
                </div>
                <p className="text-sm font-medium" dangerouslySetInnerHTML={{ __html: step?.instruction?.replace(/\*\*(.*?)\*\*/g, '<strong class="text-primary">$1</strong>') ?? '' }} />
              </div>
              <p className="text-xs text-muted-foreground mt-2 ml-10">👆 Clica na área destacada para continuar</p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
