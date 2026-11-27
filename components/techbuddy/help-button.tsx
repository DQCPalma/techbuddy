'use client';

import { useState, useRef, useEffect } from 'react';
import { HelpCircle, X, Send, Loader2 } from 'lucide-react';

export function HelpButton({ context }: { context?: string }) {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) textareaRef.current?.focus();
  }, [open]);

  const askHelp = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer('');
    try {
      const res = await fetch('/api/help', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, context: context ?? '' }),
      });
      if (!res.ok) throw new Error('Erro ao pedir ajuda');
      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let result = '';
      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6);
              if (data === '[DONE]') continue;
              try {
                const parsed = JSON.parse(data);
                const content = parsed?.choices?.[0]?.delta?.content ?? '';
                result += content;
                setAnswer(result);
              } catch {}
            }
          }
        }
      }
    } catch {
      setAnswer('Desculpa, não consegui obter ajuda neste momento. Tenta novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center hover:scale-105"
        aria-label="Preciso de ajuda"
      >
        <HelpCircle className="w-6 h-6" />
      </button>
      {open && (
        <div className="fixed inset-0 z-[9998] bg-black/30 flex items-end sm:items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="bg-card rounded-2xl w-full max-w-md shadow-xl" onClick={(e: React.MouseEvent) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="font-display font-bold text-lg">🤖 Preciso de Ajuda</h3>
              <button onClick={() => setOpen(false)} className="p-1 rounded-lg hover:bg-muted"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-4">
              <p className="text-sm text-muted-foreground mb-3">Faz a tua pergunta e eu explico-te de forma simples!</p>
              <div className="flex gap-2">
                <textarea
                  ref={textareaRef}
                  value={question}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setQuestion(e.target.value)}
                  onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); askHelp(); } }}
                  placeholder="Exemplo: O que é uma pasta no computador?"
                  className="flex-1 min-h-[60px] rounded-xl border border-input bg-background px-4 py-2.5 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-ring"
                  rows={2}
                />
                <button
                  onClick={askHelp}
                  disabled={loading || !question.trim()}
                  className="self-end px-4 py-2.5 bg-primary text-primary-foreground rounded-xl disabled:opacity-50 hover:opacity-90 transition-opacity"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                </button>
              </div>
              {answer && (
                <div className="mt-4 bg-muted/50 rounded-xl p-4 text-sm leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto">
                  {answer}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
