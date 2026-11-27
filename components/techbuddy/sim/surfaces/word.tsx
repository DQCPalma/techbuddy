'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import {
  Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight,
  Save, Printer, List, Type, FileText, Check,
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
  const [align, setAlign] = useState<'left' | 'center' | 'right'>('left');
  const [big, setBig] = useState(false);
  const [bullets, setBullets] = useState(false);
  const [saved, setSaved] = useState(false);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const btn = (id: string, Icon: any, label: string, onClick: () => void, active?: boolean) => (
    <button onClick={onClick} title={label} className={cn('p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800', active && 'bg-sky-100 dark:bg-sky-900/40 text-sky-700 dark:text-sky-300', act(id) && ring)}><Icon className="w-4 h-4" /></button>
  );

  return (
    <SimChrome appName="Documento1 — Word" icon={<FileText className="w-4 h-4 text-blue-600" />} fullName={fullName} initials={initials}>
      <div className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
        {/* Ribbon */}
        <div className="flex items-center gap-1 px-3 py-2 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 flex-wrap">
          {btn('btn:save', Save, 'Guardar', () => click('btn:save', () => setSaved(true)), saved)}
          {btn('btn:print', Printer, 'Imprimir', () => click('btn:print', () => {}))}
          <span className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-1" />
          {btn('btn:fontsize', Type, 'Aumentar letra', () => click('btn:fontsize', () => setBig((v) => !v)), big)}
          {btn('btn:bold', Bold, 'Negrito', () => click('btn:bold', () => setBold((v) => !v)), bold)}
          {btn('btn:italic', Italic, 'Itálico', () => click('btn:italic', () => setItalic((v) => !v)), italic)}
          {btn('btn:underline', Underline, 'Sublinhado', () => click('btn:underline', () => setUnderline((v) => !v)), underline)}
          <span className="w-px h-5 bg-slate-200 dark:bg-slate-700 mx-1" />
          {btn('btn:align-left', AlignLeft, 'Alinhar à esquerda', () => click('btn:align-left', () => setAlign('left')), align === 'left')}
          {btn('btn:align-center', AlignCenter, 'Centrar', () => click('btn:align-center', () => setAlign('center')), align === 'center')}
          {btn('btn:align-right', AlignRight, 'Alinhar à direita', () => click('btn:align-right', () => setAlign('right')), align === 'right')}
          {btn('btn:bullets', List, 'Lista', () => click('btn:bullets', () => setBullets((v) => !v)), bullets)}
          {saved && <span className="ml-auto inline-flex items-center gap-1 text-xs text-emerald-600"><Check className="w-3.5 h-3.5" /> Guardado</span>}
        </div>

        {/* Page */}
        <div className="p-6 flex justify-center h-[360px] overflow-y-auto">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 shadow-lg rounded-sm p-8 min-h-full">
            <textarea
              value={text}
              onChange={(e) => { setText(e.target.value); sim.attempt('field:doc', 'type', e.target.value); }}
              placeholder="Escreve aqui o teu texto..."
              className={cn(
                'w-full h-full min-h-[240px] resize-none outline-none bg-transparent leading-relaxed',
                bold && 'font-bold', italic && 'italic', underline && 'underline',
                big ? 'text-2xl' : 'text-base',
                align === 'center' && 'text-center', align === 'right' && 'text-right',
                act('field:doc') && ring,
              )}
            />
          </div>
        </div>
      </div>
    </SimChrome>
  );
}
