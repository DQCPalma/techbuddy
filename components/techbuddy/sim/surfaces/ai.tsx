'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Check, Copy, SquarePen } from 'lucide-react';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { cn } from '@/lib/utils';
import type { SurfaceProps } from '@/lib/sim/types';
import { normalizeText, useSim } from '../sim-context';
import { BrowserWindow } from '../ui/browser-window';
import { HIGHLIGHT } from '../ui/highlight';

const APPS = {
  chatgpt: { name: 'ChatGPT', url: 'chatgpt.com', placeholder: 'Pergunta o que quiseres', compose: 'Novo chat' },
  gemini: { name: 'Gemini', url: 'gemini.google.com', placeholder: 'Pergunta ao Gemini', compose: 'Nova conversa' },
  copilot: { name: 'Copilot', url: 'copilot.microsoft.com', placeholder: 'Envia uma mensagem ao Copilot', compose: 'Nova conversa' },
};

function exampleReply(prompt: string): string {
  const text = normalizeText(prompt);
  if (text.includes('agradecimento')) return 'Olá,\n\nMuito obrigado por me ajudares no outro dia. O teu gesto fez toda a diferença e fiquei muito contente por poder contar contigo.\n\nUm abraço!';
  if (text.includes('parabens')) return 'Querido neto,\n\nMuitos parabéns! Espero que tenhas um dia cheio de alegria. Que este novo ano te traga saúde e muitas aventuras.\n\nUm grande beijinho!';
  if (text.includes('poema')) return 'Ao nascer de um dia claro,\na janela ganha cor.\nA manhã acorda a rua\ne o jardim abre uma flor.';
  if (text.includes('sobremesa')) return 'Para acompanhar a sopa, podes preparar uma maçã assada com canela. Corta a maçã ao meio, retira as sementes e leva-a ao forno até ficar macia.';
  if (text.includes('jantar')) return 'Que tal uma sopa de legumes com pão torrado? Podes fazer a sopa com cenoura, curgete, cebola e batata. Coze os legumes em água, tritura-os e ajusta o tempero no fim.';
  if (text.includes('inteligencia artificial')) return 'A inteligência artificial é tecnologia que aprende padrões a partir de exemplos. Pode ajudar a escrever textos, a traduzir frases ou a reconhecer objetos numa fotografia.';
  if (text.includes('fotografias')) return 'Liga o telemóvel ao computador com um cabo USB. Desbloqueia o telemóvel e escolhe «Transferência de ficheiros» se aparecer essa opção. Depois abre o Explorador de Ficheiros e procura a pasta das fotografias no telemóvel.';
  return 'Olá! Posso ajudar-te a escrever uma mensagem, explicar uma palavra ou organizar uma tarefa. Diz-me o que gostarias de fazer.';
}

export function AiSurface({ scenario, initials }: SurfaceProps) {
  const sim = useSim();
  const app = scenario.data?.provider === 'gemini' ? 'gemini' : scenario.data?.provider === 'copilot' ? 'copilot' : 'chatgpt';
  const config = APPS[app];
  const [turns, setTurns] = useState<{ question: string; answer: string }[]>([]);
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);
  const conversation = useRef<HTMLDivElement>(null);
  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;

  useEffect(() => {
    if (conversation.current) conversation.current.scrollTop = conversation.current.scrollHeight;
  }, [turns]);

  function send(action: 'click' | 'key') {
    const question = input.trim();
    const accepted = question && (action === 'click' ? sim.attempt('btn:send', 'click') : sim.attempt('field:prompt', 'key', 'Enter'));
    if (!accepted) return;
    setTurns((previous) => [...previous, { question, answer: exampleReply(question) }]);
    setInput('');
    setCopied(false);
  }

  return (
    <BrowserWindow tabs={[{ title: config.name, icon: <AppLogo app={app} alt="" className="size-4" /> }]} url={config.url} initials={initials} canGoBack={false}>
      <div className="grid h-[430px] grid-cols-[minmax(0,1fr)] bg-white text-slate-900 sm:grid-cols-[175px_minmax(0,1fr)]">
        <aside className="flex items-center gap-3 border-b border-slate-200 bg-slate-50 p-3 sm:flex-col sm:items-start sm:border-b-0 sm:border-r">
          <p className="flex items-center gap-2 font-semibold"><AppLogo app={app} alt="" className="size-5" /> {config.name}</p>
          <button type="button" onClick={() => {
            if (sim.attempt('btn:newchat', 'click')) { setTurns([]); setInput(''); setCopied(false); }
          }} className={cn('flex items-center gap-2 rounded-lg px-2 py-2 hover:bg-slate-100', hl('btn:newchat'))}><SquarePen className="size-4" /> {config.compose}</button>
        </aside>
        <div className="flex min-h-0 min-w-0 flex-col">
          <div ref={conversation} aria-live="polite" className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6">
            {turns.length === 0 && <p className="grid h-full place-items-center text-xl font-semibold">Em que posso ajudar?</p>}
            {turns.map((turn, index) => (
              <div key={index} className="space-y-3">
                <p className="ml-auto max-w-[85%] whitespace-pre-wrap rounded-2xl bg-slate-100 px-4 py-2">{turn.question}</p>
                <p className="whitespace-pre-wrap leading-relaxed">{turn.answer}</p>
                <button type="button" aria-label="Copiar" title="Copiar" onClick={() => {
                  if (sim.attempt('btn:copy', 'click')) {
                    void navigator.clipboard?.writeText(turn.answer).then(() => setCopied(true), () => setCopied(false));
                  }
                }} className={cn('rounded p-2 hover:bg-slate-100', hl('btn:copy'))}>
                  {copied && index === turns.length - 1 ? <Check className="size-4" /> : <Copy className="size-4" />}
                </button>
              </div>
            ))}
          </div>
          <div className="p-3">
            <div className={cn('flex items-end gap-2 rounded-2xl border border-slate-300 px-3 py-2 shadow-sm', hl('field:prompt'))}>
              <textarea
                aria-label={config.placeholder}
                placeholder={config.placeholder}
                value={input}
                onChange={(event) => { setInput(event.target.value); sim.attempt('field:prompt', 'type', event.target.value); }}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); send('key'); }
                }}
                rows={2}
                className="min-w-0 flex-1 resize-none bg-transparent outline-none"
              />
              <button type="button" aria-label="Enviar" title="Enviar" onClick={() => send('click')} disabled={!input.trim()} className={cn('grid size-9 shrink-0 place-items-center rounded-full bg-slate-900 text-white disabled:opacity-40', hl('btn:send'))}><ArrowUp className="size-5" /></button>
            </div>
          </div>
        </div>
      </div>
    </BrowserWindow>
  );
}
