'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import { Sparkles, Send, Plus, Copy, Check, Bot } from 'lucide-react';

// A simplified ChatGPT-like assistant. The learner writes a question and
// sends it; the assistant replies with a helpful (scripted) answer that can
// be copied. Suggestion chips help beginners get started.

interface Msg { role: 'user' | 'bot'; text: string; }
interface Chip { id: string; label: string; prompt: string; }

const DEFAULT_CHIPS: Chip[] = [
  { id: 'c1', label: 'Escrever um email de parabéns', prompt: 'Ajuda-me a escrever um email de parabéns para o meu neto que fez anos.' },
  { id: 'c2', label: 'Ideia para o jantar', prompt: 'Dá-me uma ideia simples e saudável para o jantar de hoje.' },
  { id: 'c3', label: 'Explicar uma palavra', prompt: 'Explica-me de forma simples o que é a inteligência artificial.' },
];

function cannedReply(prompt: string): string {
  const v = prompt.toLowerCase();
  if (v.includes('email') || v.includes('parab')) {
    return 'Claro! Aqui tens uma sugestão:\n\n"Querido neto, muitos parabéns pelo teu dia! Que tenhas um ano cheio de saúde e alegria. Um grande beijinho da avó."\n\nPodes copiar este texto e usá-lo no teu email. 😊';
  }
  if (v.includes('jantar') || v.includes('receita') || v.includes('comer')) {
    return 'Que tal uma sopa de legumes com um ovo cozido e pão? É simples, saudável e leve para o jantar. Se quiseres, dou-te o passo a passo.';
  }
  if (v.includes('tempo') || v.includes('meteo')) {
    return 'Para saberes o tempo de hoje, o melhor é consultares o site do IPMA. Queres que te explique como lá chegar?';
  }
  return 'Com certeza! Aqui está uma resposta clara e simples para a tua pergunta. Se precisares de mais pormenores, é só continuares a conversa comigo — estou aqui para ajudar. 🙂';
}

export function AiSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const chips: Chip[] = data.chips ?? DEFAULT_CHIPS;
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const send = () => {
    const text = input.trim();
    if (!text) return;
    setMessages((m) => [...m, { role: 'user', text }, { role: 'bot', text: cannedReply(text) }]);
    setInput('');
    setCopied(false);
  };

  const lastBotIndex = (() => { for (let i = messages.length - 1; i >= 0; i--) if (messages[i].role === 'bot') return i; return -1; })();

  return (
    <SimChrome appName="Assistente de IA" icon={<Sparkles className="w-4 h-4 text-violet-500" />} fullName={fullName} initials={initials}>
      <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col h-[440px]">
        {/* Header */}
        <div className="flex items-center gap-2 px-4 py-2.5 border-b border-slate-200 dark:border-slate-700">
          <Sparkles className="w-5 h-5 text-violet-500" />
          <span className="font-semibold text-sm">Assistente de IA</span>
          <button onClick={() => click('btn:newchat', () => { setMessages([]); setInput(''); setCopied(false); })} className={cn('ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700', act('btn:newchat') && ring)}><Plus className="w-3.5 h-3.5" /> Conversa nova</button>
        </div>

        {/* Conversation */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-4 px-6">
              <span className="w-14 h-14 rounded-2xl bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center"><Sparkles className="w-7 h-7 text-violet-500" /></span>
              <p className="text-lg font-semibold">Olá{fullName ? `, ${fullName.split(' ')[0]}` : ''}! Em que posso ajudar?</p>
              <p className="text-sm text-slate-400">Escolhe uma sugestão ou escreve a tua pergunta em baixo.</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {chips.map((c) => (
                  <button key={c.id} onClick={() => click('chip:' + c.id, () => setInput(c.prompt))} className={cn('px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm hover:bg-slate-50 dark:hover:bg-slate-800 text-left', act('chip:' + c.id) && ring)}>{c.label}</button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((m, i) => (
              <div key={i} className={cn('flex gap-2', m.role === 'user' ? 'justify-end' : 'justify-start')}>
                {m.role === 'bot' && <span className="w-8 h-8 rounded-full bg-violet-100 dark:bg-violet-900/40 flex items-center justify-center shrink-0"><Bot className="w-4 h-4 text-violet-500" /></span>}
                <div className={cn('max-w-[78%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-line', m.role === 'user' ? 'bg-violet-500 text-white rounded-br-sm' : 'bg-slate-100 dark:bg-slate-800 rounded-bl-sm')}>
                  {m.text}
                  {m.role === 'bot' && i === lastBotIndex && (
                    <div className="mt-2">
                      <button onClick={() => click('btn:copy', () => { setCopied(true); try { navigator.clipboard?.writeText(m.text); } catch {} })} className={cn('inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200', act('btn:copy') && ring)}>
                        {copied ? <><Check className="w-3.5 h-3.5 text-emerald-500" /> Copiado</> : <><Copy className="w-3.5 h-3.5" /> Copiar</>}
                      </button>
                    </div>
                  )}
                </div>
                {m.role === 'user' && <span className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white text-xs font-bold flex items-center justify-center shrink-0">{initials || '🙂'}</span>}
              </div>
            ))
          )}
        </div>

        {/* Composer */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-700">
          <div className={cn('flex items-end gap-2 px-3 py-2 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800', act('field:prompt') && ring)}>
            <textarea
              value={input}
              onChange={(e) => { setInput(e.target.value); sim.attempt('field:prompt', 'type', e.target.value); }}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
              rows={1}
              placeholder="Escreve aqui a tua pergunta..."
              className="flex-1 bg-transparent text-sm outline-none resize-none max-h-20"
            />
            <button onClick={() => click('btn:send', send)} className={cn('w-9 h-9 rounded-full bg-violet-500 text-white flex items-center justify-center shrink-0', act('btn:send') && ring)}><Send className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </SimChrome>
  );
}
