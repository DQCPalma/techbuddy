'use client';

import { useState, type ReactNode } from 'react';
import { ArrowLeft, ChevronDown, Printer } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { HIGHLIGHT } from './highlight';

export function WordPrint({ children, onBack }: { children: ReactNode; onBack: () => void }) {
  const sim = useSim();
  const [properties, setProperties] = useState(false);
  const [printAll, setPrintAll] = useState(true);
  const [rangeOpen, setRangeOpen] = useState(false);
  const [copies, setCopies] = useState('1');
  const [pages, setPages] = useState('');
  const [colour, setColour] = useState('A cores');
  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const active = 'inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3 py-2 hover:bg-slate-50';

  function choose(id: string, effect: () => void) {
    if (sim.attempt(id, 'click')) effect();
  }

  return (
    <div className="relative grid min-h-[380px] gap-5 bg-slate-100 p-4 text-slate-900 md:grid-cols-[230px_1fr]">
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4">
        <button type="button" aria-label="Voltar ao documento" title="Voltar ao documento" onClick={() => { sim.attempt('btn:cancelprint', 'click'); onBack(); }} className={cn(active, hl('btn:cancelprint'))}>
          <ArrowLeft className="size-4" />
        </button>
        <h3 className="text-xl font-semibold">Imprimir</h3>
        <div className="flex items-end gap-3">
          <button type="button" onClick={() => choose('btn:confirmprint', onBack)} className={cn(active, hl('btn:confirmprint'))}><Printer className="size-4" /> Imprimir</button>
          <label className="text-xs">Cópias
            <input type="number" min={1} value={copies} onFocus={(event) => event.target.select()} onChange={(event) => { setCopies(event.target.value); sim.attempt('field:copies', 'type', event.target.value); }} className={cn('mt-1 block w-14 rounded border border-slate-300 p-1.5', hl('field:copies'))} />
          </label>
        </div>
        <div className="space-y-1">
          <h4 className="font-semibold">Impressora</h4>
          <p>HP DeskJet 2700</p>
          <button type="button" onClick={() => choose('btn:printer-properties', () => setProperties(true))} className={cn('text-blue-800 underline', hl('btn:printer-properties'))}>Propriedades da Impressora</button>
        </div>
        <div className="space-y-1">
          <h4 className="font-semibold">Definições</h4>
          <button type="button" aria-expanded={rangeOpen} onClick={() => setRangeOpen(!rangeOpen)} className={cn(active, 'w-full justify-between', hl('opt:allpages') && !rangeOpen && HIGHLIGHT)}>
            {printAll ? 'Imprimir Todas as Páginas' : 'Impressão Personalizada'} <ChevronDown className="size-4 shrink-0" />
          </button>
          {rangeOpen && (
            <button type="button" onClick={() => choose('opt:allpages', () => { setPrintAll(true); setPages(''); setRangeOpen(false); })} className={cn(active, hl('opt:allpages'))}>Imprimir Todas as Páginas</button>
          )}
          <label className="block text-xs">Páginas
            <input value={pages} placeholder="1-2" onChange={(event) => { setPages(event.target.value); setPrintAll(!event.target.value); sim.attempt('field:pages', 'type', event.target.value); }} className={cn('mt-1 block w-full rounded border border-slate-300 p-1.5', hl('field:pages'))} />
          </label>
        </div>
      </div>
      <div className="mx-auto w-full max-w-xl rounded-sm bg-white p-8 leading-relaxed shadow-md" aria-label={printAll ? 'Pré-visualização de todas as páginas' : `Pré-visualização das páginas ${pages}`}>
        {children}
      </div>
      {properties && (
        <div className="absolute inset-0 z-30 grid place-items-center bg-slate-950/30 p-3">
          <section role="dialog" aria-label="Propriedades da Impressora" className="w-full max-w-sm space-y-4 rounded-xl border border-slate-300 bg-white p-5 shadow-lg">
            <h4 className="font-semibold">Propriedades da Impressora</h4>
            <fieldset className="space-y-2">
              <legend className="mb-2">Cor</legend>
              {(['A cores', 'Preto e branco'] as const).map((label) => {
                const id = label === 'A cores' ? 'opt:color' : 'opt:bw';
                return (
                  <label key={id} className={cn('flex items-center gap-2 rounded p-1', hl(id))}>
                    <input type="radio" name="print-colour" checked={colour === label} onClick={() => choose(id, () => setColour(label))} readOnly /> {label}
                  </label>
                );
              })}
            </fieldset>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setProperties(false)} className={active}>Cancelar</button>
              <button type="button" onClick={() => choose('dialog:properties-ok', () => setProperties(false))} className={cn(active, hl('dialog:properties-ok'))}>OK</button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
