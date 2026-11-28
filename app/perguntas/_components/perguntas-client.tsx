'use client';

import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import Link from 'next/link';
import { BookOpen, Dumbbell, BookA, Search, Loader2, RotateCcw, Sparkles, ChevronRight } from 'lucide-react';
import { Header } from '@/components/techbuddy/header';
import { search, type SearchDoc } from '@/lib/search';
import { askAssistant, type ChatMessage } from '@/lib/assistant';
import { cn } from '@/lib/utils';

const SUGGESTIONS = [
  'Como faço uma videochamada com a família?',
  'Como sei se um email ou SMS é burla?',
  'Como aumento o tamanho das letras no ecrã?',
  'O que é a "nuvem" e para que serve?',
  'Como passo as fotos do telemóvel para o computador?',
];

const KIND = {
  lesson: { label: 'Lição', icon: BookOpen, cls: 'bg-primary/10 text-primary' },
  training: { label: 'Treino prático', icon: Dumbbell, cls: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' },
  glossary: { label: 'Glossário', icon: BookA, cls: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300' },
} as const;

// ?q= from the URL, read without an effect (hydration-safe).
const subscribeNoop = () => () => {};
function useQueryParam(name: string): string {
  return useSyncExternalStore(
    subscribeNoop,
    () => (new URLSearchParams(window.location.search).get(name) ?? '').slice(0, 1000),
    () => '',
  );
}

function ResultCard({ doc }: { doc: SearchDoc }) {
  const k = KIND[doc.kind];
  const Icon = k.icon;
  const body = (
    <div className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/40 transition-colors">
      <span className={cn('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', k.cls)}>
        <Icon className="w-5 h-5" />
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground">
          {k.label} · {doc.context}
        </p>
        <p className="font-semibold">{doc.title}</p>
        <p className={cn('text-sm text-muted-foreground', doc.href && 'line-clamp-2')}>{doc.snippet}</p>
      </div>
      {doc.href && <ChevronRight className="w-5 h-5 text-muted-foreground self-center" />}
    </div>
  );
  return doc.href ? (
    <Link href={doc.href} className="block">
      {body}
    </Link>
  ) : (
    body
  );
}

export function PerguntasClient({ index }: { index: SearchDoc[] }) {
  const initialQuery = useQueryParam('q');
  const autoAsk = useQueryParam('ask') === '1';
  const [typed, setTyped] = useState<string | null>(null); // null = not edited yet
  const query = typed ?? initialQuery;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [streaming, setStreaming] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const autoAskedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const responseRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  const results = useMemo(() => search(index, query, 6), [index, query]);
  const busy = streaming !== null;

  const ask = async (text: string) => {
    const question = text.trim();
    if (!question || abortRef.current) return;
    const history: ChatMessage[] = [...messages, { role: 'user', content: question }];
    const controller = new AbortController();
    abortRef.current = controller;
    setMessages(history);
    setTyped('');
    setError(null);
    setStreaming('');
    requestAnimationFrame(() => responseRef.current?.scrollIntoView({ block: 'nearest' }));
    try {
      const answer = await askAssistant({ messages: history.slice(-12) }, setStreaming, controller.signal);
      if (!controller.signal.aborted) setMessages([...history, { role: 'assistant', content: answer }]);
    } catch (e) {
      if (!controller.signal.aborted) {
        setMessages(messages);
        setTyped((draft) => draft || question);
        setError(e instanceof Error ? e.message : 'Não foi possível obter uma resposta.');
      }
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        if (!controller.signal.aborted) setStreaming(null);
      }
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(query);
  };

  useEffect(() => {
    if (autoAsk && initialQuery.trim() && !autoAskedRef.current) {
      autoAskedRef.current = true;
      void ask(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoAsk, initialQuery]);

  const reset = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setMessages([]);
    setStreaming(null);
    setError(null);
    setTyped('');
    inputRef.current?.focus();
  };

  // Course material related to each question, shown under the answer.
  const relatedTo = (question: string) => search(index, question, 3).filter((d) => d.kind !== 'glossary');

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <h1 className="text-3xl font-display font-bold tracking-tight mb-2">Perguntas e respostas</h1>
        <p className="text-muted-foreground text-lg mb-6">Pesquisa nas lições e treinos, ou pergunta ao TechBuddy o que quiseres sobre computadores, telemóveis e internet.</p>

        <form onSubmit={onSubmit} className="flex flex-col sm:flex-row gap-2 mb-3">
          <label className="flex-1 flex items-center gap-3 h-14 px-4 rounded-2xl border-2 border-input bg-card focus-within:border-primary">
            <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="Escreve a tua dúvida. Ex.: como mudar o nome a uma pasta"
              maxLength={1000}
              aria-label="Pesquisa ou pergunta"
              className="flex-1 min-w-0 bg-transparent outline-none text-lg"
            />
          </label>
          <button type="submit" disabled={!query.trim() || busy} className="h-14 px-6 rounded-2xl bg-primary text-primary-foreground font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50 hover:opacity-90">
            {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />} Perguntar ao TechBuddy
          </button>
        </form>

        {/* Instant results from the course */}
        {error && <p role="alert" className="mb-4 rounded-xl border border-destructive/40 px-4 py-3 text-destructive">{error}</p>}
        {query.trim() && (
          <section className="mb-8" aria-live="polite">
            <h2 className="text-sm font-semibold text-muted-foreground mb-2">{results.length ? 'No curso TechBuddy' : 'Nada no curso sobre isto. Carrega em «Perguntar ao TechBuddy».'}</h2>
            <div className="space-y-2">
              {results.map((d) => (
                <ResultCard key={d.kind + d.title + d.context} doc={d} />
              ))}
            </div>
          </section>
        )}

        {/* Conversation */}
        {messages.length === 0 && !query.trim() && (
          <section className="mb-8">
            <h2 className="text-sm font-semibold text-muted-foreground mb-3">Experimenta perguntar:</h2>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button key={s} onClick={() => { setTyped(s); inputRef.current?.focus(); }} className="px-4 py-2.5 rounded-full border border-border bg-card text-sm hover:border-primary/50 hover:bg-primary/5 text-left">
                  {s}
                </button>
              ))}
            </div>
          </section>
        )}

        {messages.length > 0 && (
          <section aria-label="Conversa com o TechBuddy" className="space-y-4">
            {messages.map((m, i) =>
              m.role === 'user' ? (
                <div key={i} className="flex justify-end">
                  <p className="max-w-[85%] rounded-2xl rounded-br-md bg-primary text-primary-foreground px-4 py-3 text-base whitespace-pre-wrap break-words">{m.content}</p>
                </div>
              ) : (
                <div key={i}>
                  <div className="max-w-[95%] rounded-2xl rounded-bl-md bg-card border border-border px-4 py-3 text-base leading-relaxed whitespace-pre-wrap break-words">{m.content}</div>
                  {(() => {
                    const related = relatedTo(messages[i - 1]?.content ?? '');
                    return related.length ? (
                      <div className="mt-3 ml-1">
                        <p className="text-sm font-semibold text-muted-foreground mb-2">Para praticar no TechBuddy:</p>
                        <div className="space-y-2">
                          {related.map((d) => (
                            <ResultCard key={d.kind + d.title + d.context} doc={d} />
                          ))}
                        </div>
                      </div>
                    ) : null;
                  })()}
                </div>
              ),
            )}
            {streaming !== null && (
              <div ref={responseRef} className="max-w-[95%] rounded-2xl rounded-bl-md bg-card border border-border px-4 py-3 text-base leading-relaxed whitespace-pre-wrap break-words">
                {streaming || (
                  <span role="status" className="inline-flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="w-4 h-4 animate-spin" /> A pensar…
                  </span>
                )}
              </div>
            )}
            <div className="flex items-center justify-between pt-2">
              <p className="text-xs text-muted-foreground">As respostas são escritas por inteligência artificial e podem ter erros. Nunca partilhes palavras-passe ou códigos.</p>
              <button onClick={reset} className="inline-flex items-center gap-1.5 text-sm text-primary font-medium hover:underline flex-shrink-0 ml-3">
                <RotateCcw className="w-4 h-4" /> Nova conversa
              </button>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
