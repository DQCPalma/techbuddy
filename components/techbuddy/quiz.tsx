'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, ChevronRight, RotateCcw, Trophy } from 'lucide-react';

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (score: number) => void;
}

export function Quiz({ questions, onComplete }: QuizProps) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const safeQuestions = questions ?? [];
  const q = safeQuestions[currentQ];

  const handleSelect = (idx: number) => {
    if (showResult) return;
    setSelected(idx);
    setShowResult(true);
    if (idx === q?.correctIndex) {
      setScore((p) => p + 1);
    }
  };

  const nextQuestion = () => {
    setSelected(null);
    setShowResult(false);
    if (currentQ >= safeQuestions.length - 1) {
      const finalScore = score;
      setFinished(true);
      onComplete?.(finalScore);
    } else {
      setCurrentQ((p) => p + 1);
    }
  };

  const reset = () => {
    setCurrentQ(0);
    setSelected(null);
    setShowResult(false);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = safeQuestions.length ? Math.round((score / safeQuestions.length) * 100) : 0;
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-card rounded-2xl border border-border p-6 text-center">
        <Trophy className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
        <h4 className="font-display font-bold text-xl mb-1">Quiz Concluído!</h4>
        <p className="text-3xl font-bold text-primary my-2">{score}/{safeQuestions.length}</p>
        <p className="text-muted-foreground text-sm mb-4">
          {pct >= 80 ? 'Excelente trabalho! 🎉' : pct >= 50 ? 'Bom trabalho! Continua a praticar. 💪' : 'Não desanimes! Revê a lição e tenta novamente. 📖'}
        </p>
        <button onClick={reset} className="inline-flex items-center gap-2 px-5 py-2.5 bg-secondary text-secondary-foreground rounded-xl text-sm font-medium hover:bg-secondary/80 transition-colors">
          <RotateCcw className="w-4 h-4" /> Tentar novamente
        </button>
      </motion.div>
    );
  }

  if (!q) return null;

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden">
      <div className="bg-muted/50 px-5 py-3 border-b border-border flex items-center justify-between">
        <h4 className="font-display font-bold text-base">📝 Quiz</h4>
        <span className="text-xs font-medium text-muted-foreground">Pergunta {currentQ + 1}/{safeQuestions.length}</span>
      </div>
      <div className="p-5">
        <p className="font-medium text-base mb-4">{q.question}</p>
        <div className="space-y-2.5">
          {(q.options ?? []).map((opt: string, idx: number) => {
            let cls = 'border-border hover:border-primary/50 hover:bg-primary/5';
            if (showResult && idx === q.correctIndex) cls = 'border-green-500 bg-green-50 dark:bg-green-950/30';
            else if (showResult && idx === selected && idx !== q.correctIndex) cls = 'border-red-500 bg-red-50 dark:bg-red-950/30';
            else if (showResult) cls = 'border-border opacity-50';

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={showResult}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all text-sm flex items-center gap-3 ${cls}`}
              >
                <span className="w-7 h-7 rounded-full bg-muted flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1">{opt}</span>
                {showResult && idx === q.correctIndex && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                {showResult && idx === selected && idx !== q.correctIndex && <XCircle className="w-5 h-5 text-red-500" />}
              </button>
            );
          })}
        </div>

        {showResult && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
            <div className={`rounded-xl p-3 text-sm ${selected === q.correctIndex ? 'bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400' : 'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400'}`}>
              {q.explanation}
            </div>
            <button
              onClick={nextQuestion}
              className="mt-3 inline-flex items-center gap-1.5 px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
            >
              {currentQ >= safeQuestions.length - 1 ? 'Ver resultado' : 'Próxima pergunta'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
