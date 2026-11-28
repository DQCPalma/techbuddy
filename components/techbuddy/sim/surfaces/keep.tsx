'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { normalizeText, useSim } from '../sim-context';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { BrowserWindow } from '../ui/browser-window';
import type { SurfaceProps } from '@/lib/sim/types';
import { Search, Pin, Palette, Trash2, Archive, EllipsisVertical, Bell } from 'lucide-react';

interface Note { id: string; title: string; body: string; color: string; pinned: boolean; reminder?: string; archived?: boolean; }

const COLORS = ['bg-white', 'bg-amber-100', 'bg-emerald-100', 'bg-sky-100'];
const COLOR_LABELS = ['Predefinida', 'Amarelo', 'Verde', 'Azul'];

const DEFAULT_NOTES: Note[] = [
  { id: 'n1', title: 'Medicamentos', body: 'Tomar o comprimido da tensão ao pequeno-almoço.', color: COLORS[1], pinned: false },
  { id: 'n2', title: 'Aniversários', body: 'Neto Tomás — 15 de dezembro.', color: COLORS[2], pinned: false },
];

export function KeepSurface({ scenario, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [notes, setNotes] = useState<Note[]>(data.notes ?? DEFAULT_NOTES);
  const [composing, setComposing] = useState(false);
  const [draft, setDraft] = useState({ title: '', body: '' });
  const [search, setSearch] = useState('');
  const [colorFor, setColorFor] = useState<string | null>(null);
  const [moreFor, setMoreFor] = useState<string | null>(null);
  const [openNote, setOpenNote] = useState<Note | null>(null);
  const [reminderOpen, setReminderOpen] = useState(false);
  const [reminder, setReminder] = useState('');

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const visible = notes.filter((n) => !n.archived && normalizeText(`${n.title} ${n.body}`).includes(normalizeText(search)));

  return (
    <BrowserWindow tabs={[{ title: 'Google Keep', icon: <AppLogo app="google-keep" alt="" className="size-4" /> }]} url="keep.google.com" initials={initials} canGoBack={false}>
      <div className="bg-slate-50 text-slate-800 min-h-[420px]">
        {/* Top bar */}
        <div className="flex items-center gap-3 px-4 py-2.5 border-b border-slate-200 bg-white">
          <AppLogo app="google-keep" alt="" className="size-6" />
          <span className="font-semibold text-slate-600">Keep</span>
          <div className={cn('flex-1 max-w-md flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100', act('search') && ring)}>
            <Search className="w-4 h-4 text-slate-400" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); sim.attempt('search', 'type', e.target.value); }} placeholder="Pesquisar nas notas" className="flex-1 bg-transparent text-sm outline-none" />
          </div>
        </div>

        <div className="p-4">
          {/* New note box */}
          {!composing ? (
            <button onClick={() => click('btn:newnote', () => { setComposing(true); setDraft({ title: '', body: '' }); setReminder(''); })} className={cn('w-full max-w-md mx-auto block text-left px-4 py-3 rounded-xl bg-white shadow-sm border border-slate-200 text-slate-600 text-sm', act('btn:newnote') && ring)}>
              Tirar uma nota…
            </button>
          ) : (
            <div className="w-full max-w-md mx-auto bg-white rounded-xl shadow-md border border-slate-200 p-3">
              <input value={draft.title} onChange={(e) => { setDraft((d) => ({ ...d, title: e.target.value })); sim.attempt('field:notetitle', 'type', e.target.value); }} placeholder="Título" className={cn('w-full text-sm font-semibold outline-none bg-transparent mb-2', act('field:notetitle') && ring)} />
              <textarea value={draft.body} onChange={(e) => { setDraft((d) => ({ ...d, body: e.target.value })); sim.attempt('field:notebody', 'type', e.target.value); }} rows={3} placeholder="Escreve a tua nota..." className={cn('w-full text-sm outline-none bg-transparent resize-none', act('field:notebody') && ring)} />
              <div className="relative flex items-center justify-between">
                <button type="button" aria-label="Lembrar-me" title="Lembrar-me" aria-expanded={reminderOpen} onClick={() => click('btn:remind', () => setReminderOpen(!reminderOpen))} className={cn('rounded-full p-2 hover:bg-slate-100', act('btn:remind') && ring)}><Bell className="size-4" /></button>
                {reminder && <p className="text-xs text-slate-700">{reminder}</p>}
                {reminderOpen && (
                  <div className="absolute left-0 top-full z-30 w-48 rounded-lg border border-slate-300 bg-white p-1 shadow-lg">
                    <button type="button" onClick={() => click('menu:reminder-tomorrow', () => { setReminder('Amanhã, 08:00'); setReminderOpen(false); })} className={cn('flex w-full justify-between rounded p-2 hover:bg-slate-100', act('menu:reminder-tomorrow') && ring)}>Amanhã <span>08:00</span></button>
                  </div>
                )}
                <button onClick={() => click('btn:savenote', () => { setNotes((p) => [{ id: 'nn_' + Math.random().toString(36).slice(2, 6), title: draft.title, body: draft.body, color: COLORS[0], pinned: false, reminder }, ...p]); setComposing(false); setReminderOpen(false); })} className={cn('rounded-md px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100', act('btn:savenote') && ring)}>Concluído</button>
              </div>
            </div>
          )}

          {/* Notes grid */}
          <div className="mt-5 columns-2 sm:columns-3 gap-3 space-y-3">
            {visible.sort((a, b) => Number(b.pinned) - Number(a.pinned)).map((n) => (
              <div key={n.id} className={cn('break-inside-avoid rounded-xl border border-slate-200 p-3 shadow-sm', n.color, act('note:' + n.id) && ring)}>
                <div className="flex items-start justify-between gap-2">
                  <button type="button" onClick={() => click('note:' + n.id, () => setOpenNote(n))} className="grow text-left text-sm font-semibold leading-tight">{n.title || n.body}</button>
                  <button aria-label={n.pinned ? 'Desafixar nota' : 'Afixar nota'} title={n.pinned ? 'Desafixar nota' : 'Afixar nota'} onClick={() => click('pin:' + n.id, () => setNotes((p) => p.map((x) => x.id === n.id ? { ...x, pinned: !x.pinned } : x)))} className={cn('p-1 rounded-full hover:bg-black/5', n.pinned && 'text-amber-700', act('pin:' + n.id) && ring)}><Pin className={cn('w-3.5 h-3.5', n.pinned && 'fill-amber-500')} /></button>
                </div>
                {n.title && <p className="mt-1 whitespace-pre-line text-xs text-slate-600">{n.body}</p>}
                {n.reminder && <p className="mt-2 text-xs text-slate-700">{n.reminder}</p>}
                <div className="flex items-center gap-1 mt-2 relative">
                  <button aria-label="Opções de fundo" title="Opções de fundo" onClick={() => click('color:' + n.id, () => setColorFor((c) => c === n.id ? null : n.id))} className={cn('p-1 rounded-full hover:bg-black/5', act('color:' + n.id) && ring)}><Palette className="w-3.5 h-3.5" /></button>
                  <button aria-label="Arquivar" title="Arquivar" onClick={() => click('archive:' + n.id, () => setNotes((p) => p.map((note) => note.id === n.id ? { ...note, archived: true } : note)))} className={cn('p-1 rounded-full hover:bg-black/5', act('archive:' + n.id) && ring)}><Archive className="w-3.5 h-3.5" /></button>
                  <button aria-label="Mais" title="Mais" aria-expanded={moreFor === n.id} onClick={() => click('more:' + n.id, () => setMoreFor(moreFor === n.id ? null : n.id))} className={cn('p-1 rounded-full hover:bg-black/5', act('more:' + n.id) && ring)}><EllipsisVertical className="size-3.5" /></button>
                  {moreFor === n.id && <div className="absolute left-0 top-full z-30 mt-1 w-36 rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
                    <button type="button" onClick={() => click('delete:' + n.id, () => { setNotes((p) => p.filter((x) => x.id !== n.id)); setMoreFor(null); })} className={cn('inline-flex w-full items-center gap-2 rounded p-2 hover:bg-slate-100', act('delete:' + n.id) && ring)}><Trash2 className="size-4" /> Eliminar nota</button>
                  </div>}
                  {colorFor === n.id && (
                    <div className="absolute left-0 top-full mt-1 z-30 flex gap-1 bg-white border border-slate-200 rounded-lg p-1 shadow-xl">
                      {COLORS.map((c, i) => (
                        <button key={i} aria-label={COLOR_LABELS[i]} title={COLOR_LABELS[i]} onClick={() => click('setcolor:' + i, () => { setNotes((p) => p.map((x) => x.id === n.id ? { ...x, color: c } : x)); setColorFor(null); })} className={cn('w-5 h-5 rounded-full border border-slate-300', c, act('setcolor:' + i) && ring)} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        {openNote && <section role="dialog" aria-label={openNote.title} className="absolute inset-0 z-20 grid place-items-center bg-slate-950/30 p-4">
          <div className={cn('w-full max-w-md rounded-2xl p-5 shadow-lg', openNote.color)}>
            <h3 className="font-semibold">{openNote.title}</h3>
            <p className="mt-2 whitespace-pre-wrap">{openNote.body}</p>
            <button type="button" onClick={() => setOpenNote(null)} className="mt-4 rounded p-2 hover:bg-black/5">Concluído</button>
          </div>
        </section>}
      </div>
    </BrowserWindow>
  );
}
