'use client';

import { useState } from 'react';
import { ArrowLeft, FolderOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { HIGHLIGHT } from './highlight';

export function OfficeFile({ onBack, onPrint }: { onBack: () => void; onPrint?: () => void }) {
  const sim = useSim();
  const [view, setView] = useState<'menu' | 'save' | 'browse'>('menu');
  const [filename, setFilename] = useState('');
  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const button = 'rounded-lg border border-slate-200 bg-white px-3 py-2 text-left hover:bg-slate-50';

  function choose(id: string, effect: () => void) {
    if (sim.attempt(id, 'click')) effect();
  }

  return (
    <div className="flex min-h-[340px] flex-col gap-4 bg-slate-100 p-4 text-slate-800 sm:flex-row">
      <nav aria-label="Ficheiro" className="flex flex-wrap content-start gap-2 sm:w-40 sm:flex-col">
        <button type="button" aria-label="Voltar ao documento" onClick={onBack} className={button}><ArrowLeft className="size-4" /></button>
        <button type="button" onClick={() => choose('menu:file/save-as', () => setView('save'))} className={cn(button, hl('menu:file/save-as'))}>Guardar Como</button>
        {onPrint && <button type="button" onClick={() => choose('btn:print', onPrint)} className={cn(button, hl('btn:print'))}>Imprimir</button>}
      </nav>
      <div className="flex-1 rounded-xl border border-slate-200 bg-white p-5">
        {view === 'menu' ? <h3 className="text-xl font-semibold">Ficheiro</h3> : <>
          <h3 className="mb-4 text-xl font-semibold">Guardar Como</h3>
          {view === 'save' ? (
            <button type="button" onClick={() => choose('menu:file/browse', () => setView('browse'))} className={cn(button, 'inline-flex items-center gap-2', hl('menu:file/browse'))}><FolderOpen className="size-4" /> Procurar</button>
          ) : (
            <form onSubmit={(event) => { event.preventDefault(); if (filename.trim()) choose('dialog:save', onBack); }} className="max-w-sm space-y-3">
              <p className="inline-flex items-center gap-2"><FolderOpen className="size-4" /> Documentos</p>
              <label className="block text-sm font-medium">Nome de ficheiro
                <input autoFocus value={filename} onChange={(event) => { setFilename(event.target.value); sim.attempt('dialog:filename', 'type', event.target.value); }} className={cn('mt-1 block w-full rounded-md border border-slate-300 px-3 py-2', hl('dialog:filename'))} />
              </label>
              <div className="flex gap-2">
                <button type="submit" className={cn(button, hl('dialog:save'))}>Guardar</button>
                <button type="button" onClick={() => setView('save')} className={button}>Cancelar</button>
              </div>
            </form>
          )}
        </>}
      </div>
    </div>
  );
}
