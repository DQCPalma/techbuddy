'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import { AppLogo } from '@/components/techbuddy/app-logo';
import type { SurfaceProps } from '@/lib/sim/types';
import { ArrowLeft, House, Search, Star, Download, LayoutGrid, Library } from 'lucide-react';

interface App { id: string; name: string; dev: string; rating: number; emoji: string; color: string; }

const APPS: App[] = [
  { id: 'whatsapp', name: 'WhatsApp', dev: 'Meta', rating: 4.6, emoji: '💬', color: 'bg-emerald-500' },
  { id: 'zoom', name: 'Zoom', dev: 'Zoom Video', rating: 4.4, emoji: '📹', color: 'bg-sky-500' },
  { id: 'spotify', name: 'Spotify', dev: 'Spotify AB', rating: 4.7, emoji: '🎵', color: 'bg-green-600' },
  { id: 'netflix', name: 'Netflix', dev: 'Netflix Inc.', rating: 4.3, emoji: '🎬', color: 'bg-red-600' },
];

export function StoreSurface({ fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const [search, setSearch] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [openApp, setOpenApp] = useState<string | null>(null);
  const [installing, setInstalling] = useState<Record<string, 'idle' | 'installing' | 'done'>>({});
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const visible = APPS.filter((a) => a.name.toLowerCase().includes(submitted.toLowerCase()));
  const detail = APPS.find((a) => a.id === openApp) || null;

  const install = (id: string) => {
    setInstalling((p) => ({ ...p, [id]: 'installing' }));
    timer.current = setTimeout(() => setInstalling((p) => ({ ...p, [id]: 'done' })), 900);
  };

  return (
    <SimChrome appName="Microsoft Store" icon={<AppLogo app="microsoft-store" alt="" className="size-4" />} fullName={fullName} initials={initials}>
      <div className="bg-slate-50 text-slate-800 min-h-[440px]">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-700">
          {detail && <button type="button" aria-label="Voltar" onClick={() => setOpenApp(null)} className="rounded-md p-2 hover:bg-slate-200"><ArrowLeft className="size-4" /></button>}
          <form onSubmit={(event) => { event.preventDefault(); if (search.trim() && sim.attempt('search', 'key', 'Enter')) { setSubmitted(search.trim()); setOpenApp(null); } }} className={cn('mx-auto flex flex-1 max-w-sm items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5', act('search') && ring)}>
            <Search className="w-4 h-4 text-slate-400" />
            <input type="search" aria-label="Procurar aplicações, jogos, filmes e muito mais" value={search} onChange={(e) => { setSearch(e.target.value); sim.attempt('search', 'type', e.target.value); }} placeholder="Procurar aplicações, jogos, filmes e muito mais" className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
          </form>
        </div>
        <div className="flex">
        <div className="hidden w-24 shrink-0 flex-col gap-4 border-r border-slate-200 p-3 text-xs text-slate-600 sm:flex">
          <span className="flex items-center gap-1.5"><House className="size-4" /> Início</span>
          <span className="flex items-center gap-1.5"><LayoutGrid className="size-4" /> Aplicações</span>
          <span className="flex items-center gap-1.5"><Library className="size-4" /> Biblioteca</span>
        </div>
        <div className="min-w-0 grow">
        {!detail ? (
          <div className="p-4">
            <h3 className="mb-3 text-lg font-semibold">{submitted ? 'Resultados da pesquisa' : 'Aplicações populares'}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {visible.map((a) => (
                <button key={a.id} aria-label={a.name} onClick={() => click('app:' + a.id, () => setOpenApp(a.id))} className={cn('flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left hover:border-slate-400', act('app:' + a.id) && ring)}>
                  <span className={cn('grid size-12 shrink-0 place-items-center rounded-xl text-2xl text-white', a.color)}>{a.id === 'spotify' ? <AppLogo app="spotify" alt="" className="size-9" /> : a.emoji}</span>
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{a.name}</span>
                    <span className="flex items-center gap-1 text-xs text-slate-600"><Star className="size-3 fill-amber-400 text-amber-500" /> {a.rating.toLocaleString('pt-PT')}</span>
                  </span>
                </button>
              ))}
              {visible.length === 0 && <p className="text-sm text-slate-400 col-span-full text-center py-6">Nenhuma aplicação encontrada.</p>}
            </div>
          </div>
        ) : (
          <div className="p-5">
            <div className="flex items-center gap-4 mb-4">
              <div className={cn('w-20 h-20 rounded-2xl text-white text-4xl flex items-center justify-center', detail.color)}>{detail.id === 'spotify' ? <AppLogo app="spotify" alt="" className="size-16" /> : detail.emoji}</div>
              <div><p className="text-xl font-bold">{detail.name}</p><p className="text-sm text-slate-400">{detail.dev}</p><p className="text-xs text-slate-400 flex items-center gap-1 mt-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {detail.rating} • Grátis</p></div>
            </div>
            {(() => {
              const st = installing[detail.id] ?? 'idle';
              return (
                <button disabled={st === 'installing'} onClick={() => { if (st === 'idle') click('btn:install', () => install(detail.id)); else if (st === 'done') click('btn:open'); }} className={cn('inline-flex items-center gap-2 rounded-lg bg-sky-800 px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-60', (st === 'done' ? act('btn:open') : act('btn:install')) && ring)}>
                  {st === 'done' ? 'Abrir' : st === 'installing' ? 'A instalar…' : <><Download className="w-4 h-4" /> Obter</>}
                </button>
              );
            })()}
          </div>
        )}
        </div>
        </div>
      </div>
    </SimChrome>
  );
}
