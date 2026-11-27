'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import { Lightbulb, Search, Pin, Palette, Trash2, CheckSquare, Archive, X } from 'lucide-react';

interface Note { id: string; title: string; body: string; color: string; pinned: boolean; }

const COLORS = ['bg-white dark:bg-slate-800', 'bg-amber-100 dark:bg-amber-900/40', 'bg-emerald-100 dark:bg-emerald-900/40', 'bg-sky-100 dark:bg-sky-900/40'];

const DEFAULT_NOTES: Note[] = [
  { id: 'n1', title: 'Medicamentos', body: 'Tomar o comprimido da tensão ao pequeno-almoço.', color: COLORS[1], pinned: false },
  { id: 'n2', title: 'Aniversários', body: 'Neto Tomás — 15 de dezembro.', color: COLORS[2], pinned: false },
];

export function KeepSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [notes, setNotes] = useState<Note[]>(() => JSON.parse(JSON.stringify(data.notes ?? DEFAULT_NOTES)));
  const [composing, setComposing] = useState(false);
  const [draft, setDraft] = useState({ title: '', body: '' });
  const [search, setSearch] = useState('');
  const [colorFor, setColorFor] = useState<string | null>(null);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const visible = notes.filter((n) => search.trim() === '' || (n.title + n.body).toLowerCase().includes(search.toLowerCase()));

  return (
    <SimChrome appName="Google Keep — Notas" icon={<Lightbulb className="w-4 h-4 text-amber-500" />} fullName={fullName} initials={initials}>
      <div className="bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 min-h-[420px]">
        {/* Top bar */}
        <div className="flex items-center gap-3 px-4 py-2.5 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
          <Lightbulb className="w-6 h-6 text-amber-400" />
          <span className="font-semibold text-slate-600 dark:text-slate-300">Keep</span>
          <div className={cn('flex-1 max-w-md flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800', act('search') && ring)}>
            <Search className="w-4 h-4 text-slate-400" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); sim.attempt('search', 'type', e.target.value); }} placeholder="Pesquisar nas notas" className="flex-1 bg-transparent text-sm outline-none" />
          </div>
        </div>

        <div className="p-4">
          {/* New note box */}
          {!composing ? (
            <button onClick={() => click('btn:newnote', () => { setComposing(true); setDraft({ title: '', body: '' }); })} className={cn('w-full max-w-md mx-auto block text-left px-4 py-3 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700 text-slate-400 text-sm', act('btn:newnote') && ring)}>
              Criar uma nota...
            </button>
          ) : (
            <div className="w-full max-w-md mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 p-3">
              <input value={draft.title} onChange={(e) => { setDraft((d) => ({ ...d, title: e.target.value })); sim.attempt('field:notetitle', 'type', e.target.value); }} placeholder="Título" className={cn('w-full text-sm font-semibold outline-none bg-transparent mb-2', act('field:notetitle') && ring)} />
              <textarea value={draft.body} onChange={(e) => { setDraft((d) => ({ ...d, body: e.target.value })); sim.attempt('field:notebody', 'type', e.target.value); }} rows={3} placeholder="Escreve a tua nota..." className={cn('w-full text-sm outline-none bg-transparent resize-none', act('field:notebody') && ring)} />
              <div className="flex justify-end">
                <button onClick={() => click('btn:savenote', () => { setNotes((p) => [{ id: 'nn_' + Math.random().toString(36).slice(2, 6), title: draft.title || 'Sem título', body: draft.body, color: COLORS[0], pinned: false }, ...p]); setComposing(false); })} className={cn('px-3 py-1.5 rounded-md text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700', act('btn:savenote') && ring)}>Fechar</button>
              </div>
            </div>
          )}

          {/* Notes grid */}
          <div className="mt-5 columns-2 sm:columns-3 gap-3 space-y-3">
            {visible.sort((a, b) => Number(b.pinned) - Number(a.pinned)).map((n) => (
              <div key={n.id} className={cn('break-inside-avoid rounded-xl border border-slate-200 dark:border-slate-700 p-3 shadow-sm', n.color, act('note:' + n.id) && ring)}>
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-sm leading-tight">{n.title}</p>
                  <button onClick={() => click('pin:' + n.id, () => setNotes((p) => p.map((x) => x.id === n.id ? { ...x, pinned: !x.pinned } : x)))} className={cn('p-1 rounded-full hover:bg-black/5', n.pinned && 'text-amber-600', act('pin:' + n.id) && ring)}><Pin className={cn('w-3.5 h-3.5', n.pinned && 'fill-amber-500')} /></button>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 whitespace-pre-line">{n.body}</p>
                <div className="flex items-center gap-1 mt-2 relative">
                  <button onClick={() => click('color:' + n.id, () => setColorFor((c) => c === n.id ? null : n.id))} className={cn('p-1 rounded-full hover:bg-black/5', act('color:' + n.id) && ring)}><Palette className="w-3.5 h-3.5" /></button>
                  <button onClick={() => click('archive:' + n.id, () => setNotes((p) => p.filter((x) => x.id !== n.id)))} className={cn('p-1 rounded-full hover:bg-black/5', act('archive:' + n.id) && ring)}><Archive className="w-3.5 h-3.5" /></button>
                  <button onClick={() => click('delete:' + n.id, () => setNotes((p) => p.filter((x) => x.id !== n.id)))} className={cn('p-1 rounded-full hover:bg-black/5 text-red-500', act('delete:' + n.id) && ring)}><Trash2 className="w-3.5 h-3.5" /></button>
                  {colorFor === n.id && (
                    <div className="absolute left-0 top-full mt-1 z-30 flex gap-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-1 shadow-xl">
                      {COLORS.map((c, i) => (
                        <button key={i} onClick={() => click('setcolor:' + i, () => { setNotes((p) => p.map((x) => x.id === n.id ? { ...x, color: c } : x)); setColorFor(null); })} className={cn('w-5 h-5 rounded-full border border-slate-300', c, act('setcolor:' + i) && ring)} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SimChrome>
  );
}
