'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import { Printer, FileText, Check } from 'lucide-react';

// A document with a Print button that opens a realistic print dialog.

export function PrinterSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const [dialog, setDialog] = useState(false);
  const [copies, setCopies] = useState('1');
  const [color, setColor] = useState<'color' | 'bw'>('color');
  const [range, setRange] = useState<'all' | 'range'>('all');
  const [pages, setPages] = useState('');
  const [printed, setPrinted] = useState(false);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  return (
    <SimChrome appName="Carta.docx — Word" icon={<FileText className="w-4 h-4 text-blue-600" />} fullName={fullName} initials={initials}>
      <div className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 relative min-h-[420px]">
        {/* Toolbar */}
        <div className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
          <button onClick={() => click('btn:print', () => setDialog(true))} className={cn('inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-blue-600 text-white text-sm font-medium', act('btn:print') && ring)}><Printer className="w-4 h-4" /> Imprimir</button>
          {printed && <span className="inline-flex items-center gap-1 text-xs text-emerald-600"><Check className="w-3.5 h-3.5" /> Enviado para a impressora</span>}
        </div>

        {/* Document preview */}
        <div className="p-6 flex justify-center">
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 shadow-lg p-6 text-sm leading-relaxed">
            <p className="font-semibold mb-2">Carta para a Segurança Social</p>
            <p className="text-slate-600 dark:text-slate-300">Exma. Senhora,<br/><br/>Venho por este meio solicitar a atualização dos meus dados pessoais...<br/><br/>Com os melhores cumprimentos,<br/>{fullName || 'O/A requerente'}</p>
          </div>
        </div>

        {/* Print dialog */}
        {dialog && (
          <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/40 p-3">
            <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700 font-semibold text-sm">Imprimir</div>
              <div className="p-4 space-y-4">
                <div>
                  <label className="text-xs text-slate-400">Impressora</label>
                  <div className="mt-1 px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 text-sm flex items-center gap-2"><Printer className="w-4 h-4 text-slate-500" /> HP DeskJet 2700 (Pronta)</div>
                </div>
                <div>
                  <label className="text-xs text-slate-400">Número de cópias</label>
                  <input value={copies} onChange={(e) => { setCopies(e.target.value); sim.attempt('field:copies', 'type', e.target.value); }} className={cn('mt-1 w-24 px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 text-sm bg-transparent outline-none', act('field:copies') && ring)} />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Cor</label>
                  <div className="flex gap-2">
                    <button onClick={() => click('opt:color', () => setColor('color'))} className={cn('px-3 py-1.5 rounded-md border text-sm', color === 'color' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-slate-200 dark:border-slate-700', act('opt:color') && ring)}>A cores</button>
                    <button onClick={() => click('opt:bw', () => setColor('bw'))} className={cn('px-3 py-1.5 rounded-md border text-sm', color === 'bw' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-slate-200 dark:border-slate-700', act('opt:bw') && ring)}>Preto e branco</button>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Páginas</label>
                  <div className="flex gap-2 items-center">
                    <button onClick={() => click('opt:allpages', () => setRange('all'))} className={cn('px-3 py-1.5 rounded-md border text-sm', range === 'all' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-slate-200 dark:border-slate-700', act('opt:allpages') && ring)}>Todas</button>
                    <button onClick={() => click('opt:range', () => setRange('range'))} className={cn('px-3 py-1.5 rounded-md border text-sm', range === 'range' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-slate-200 dark:border-slate-700', act('opt:range') && ring)}>Intervalo</button>
                    {range === 'range' && <input value={pages} onChange={(e) => { setPages(e.target.value); sim.attempt('field:pages', 'type', e.target.value); }} placeholder="ex: 1-2" className={cn('w-20 px-2 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-sm bg-transparent outline-none', act('field:pages') && ring)} />}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2 px-4 py-3 border-t border-slate-200 dark:border-slate-700">
                <button onClick={() => click('btn:cancelprint', () => setDialog(false))} className={cn('px-3 py-1.5 rounded-md text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800', act('btn:cancelprint') && ring)}>Cancelar</button>
                <button onClick={() => click('btn:confirmprint', () => { setDialog(false); setPrinted(true); })} className={cn('px-4 py-1.5 rounded-md bg-blue-600 text-white text-sm font-medium', act('btn:confirmprint') && ring)}>Imprimir</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </SimChrome>
  );
}
