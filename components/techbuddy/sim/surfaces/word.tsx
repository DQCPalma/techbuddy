'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { keyCombo, useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { OfficeFile } from '../ui/office-file';
import { WordPrint } from '../ui/word-print';
import { HIGHLIGHT } from '../ui/highlight';
import type { SurfaceProps } from '@/lib/sim/types';
import {
  AlignCenter, List, Type,
} from 'lucide-react';

// A simplified Word-like editor. Formatting buttons apply to the whole
// document so beginners see an immediate, obvious effect.

export function WordSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [text, setText] = useState<string>(data.text ?? '');
  const [bold, setBold] = useState(false);
  const [italic, setItalic] = useState(false);
  const [underline, setUnderline] = useState(false);
  const [centered, setCentered] = useState(false);
  const [big, setBig] = useState(false);
  const [bullets, setBullets] = useState(false);
  const [view, setView] = useState<'document' | 'file' | 'print'>('document');

  const act = (id: string) => sim.isActive(id);
  const ring = HIGHLIGHT;
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const btn = (id: string, label: string, icon: React.ReactNode, effect: () => void, active: boolean) => (
    <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => click(id, effect)} aria-label={label} aria-pressed={active} title={label} className={cn('inline-flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 hover:bg-slate-100', active && 'bg-sky-100 text-sky-800', act(id) && ring)}>{icon}</button>
  );

  return (
    <SimChrome appName="Documento1 — Word" icon={<AppLogo app="word" alt="" className="size-4" />} fullName={fullName} initials={initials}>
      {view === 'file' && <OfficeFile onBack={() => setView('document')} onPrint={() => setView('print')} />}
      {view === 'print' && <WordPrint onBack={() => setView('file')}><p className="whitespace-pre-wrap">{text}</p></WordPrint>}
      <div hidden={view !== 'document'} className="bg-slate-100 text-slate-800">
        <div className="flex items-center gap-4 border-b border-slate-200 bg-white px-3 py-1">
          <button type="button" onClick={() => click('menu:file', () => setView('file'))} className={cn('rounded px-2 py-1.5 font-medium hover:bg-slate-100', act('menu:file') && ring)}>Ficheiro</button>
          <span className="border-b-2 border-blue-700 px-2 py-1 font-semibold text-blue-800">Base</span>
        </div>
        <div className="flex flex-wrap gap-4 border-b border-slate-200 bg-slate-50 px-3 py-2">
          <div className="flex flex-col items-center gap-1 border-r border-slate-200 pr-4">
            <div className="flex gap-1">
              {btn('btn:fontsize', 'Aumentar tamanho do tipo de letra', <Type className="size-4" />, () => setBig(true), big)}
              {btn('btn:bold', 'Negrito', <b>N</b>, () => setBold((value) => !value), bold)}
              {btn('btn:italic', 'Itálico', <i>I</i>, () => setItalic((value) => !value), italic)}
              {btn('btn:underline', 'Sublinhado', <span className="underline">S</span>, () => setUnderline((value) => !value), underline)}
            </div>
            <span className="text-xs text-slate-600">Tipo de Letra</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="flex gap-1">
              {btn('btn:bullets', 'Marcas', <List className="size-4" />, () => setBullets(true), bullets)}
              {btn('btn:align-center', 'Centrar', <AlignCenter className="size-4" />, () => setCentered(true), centered)}
            </div>
            <span className="text-xs text-slate-600">Parágrafo</span>
          </div>
        </div>

        {/* Page */}
        <div className="p-6 flex justify-center h-[360px] overflow-y-auto">
          <div className="relative w-full max-w-lg bg-white shadow-lg rounded-sm p-8 min-h-full">
            {bullets && <span className="absolute left-5 top-8" aria-hidden="true">•</span>}
            <textarea
              aria-label="Documento"
              value={text}
              onChange={(e) => { setText(e.target.value); sim.attempt('field:doc', 'type', e.target.value); }}
              onKeyDown={(event) => {
                if (keyCombo(event) === 'Ctrl+A') sim.attempt('field:doc', 'key', 'Ctrl+A');
              }}
              className={cn(
                'w-full h-full min-h-[240px] resize-none outline-none bg-transparent leading-relaxed',
                bold && 'font-bold', italic && 'italic', underline && 'underline',
                big ? 'text-2xl' : 'text-base',
                centered && 'text-center',
                act('field:doc') && ring,
              )}
            />
          </div>
        </div>
      </div>
    </SimChrome>
  );
}
