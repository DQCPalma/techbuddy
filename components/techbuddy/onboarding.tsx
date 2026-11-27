'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useProfile } from '@/hooks/use-profile';
import { GraduationCap, ArrowRight, Lock } from 'lucide-react';

// Shown once, at the start of the course: captures the learner's name so the
// simulations can show them "logged in" with their own identity.
export function Onboarding() {
  const { profile, mounted, save } = useProfile();
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');

  if (!mounted || profile) return null;

  const canStart = first.trim().length >= 2 && last.trim().length >= 1;

  const start = () => {
    if (!canStart) return;
    save({ firstName: first.trim(), lastName: last.trim() });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      >
        <motion.div
          initial={{ scale: 0.9, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
          className="w-full max-w-md bg-card rounded-3xl shadow-2xl border border-border p-7 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="font-display font-bold text-2xl mb-2">Bem-vindo(a) ao TechBuddy!</h2>
          <p className="text-muted-foreground text-[15px] mb-6">
            Antes de começarmos, diz-me o teu nome. Vou usá-lo durante o curso e nas simulações, para pareceres mesmo que estás dentro das aplicações. 😊
          </p>

          <div className="space-y-3 text-left">
            <div>
              <label className="text-sm font-medium block mb-1.5">Primeiro nome</label>
              <input
                value={first}
                onChange={(e) => setFirst(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') start(); }}
                placeholder="Ex: Maria"
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-[16px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                autoFocus
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-1.5">Apelido</label>
              <input
                value={last}
                onChange={(e) => setLast(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') start(); }}
                placeholder="Ex: Fernandes"
                className="w-full px-4 py-3 rounded-xl border border-border bg-background text-[16px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <button
            onClick={start}
            disabled={!canStart}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold text-[16px] hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Começar o curso <ArrowRight className="w-5 h-5" />
          </button>
          <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mt-3">
            <Lock className="w-3 h-3" /> O teu nome fica guardado só neste aparelho.
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
