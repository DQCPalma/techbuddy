'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import { Store, Search, Star, Download, Check } from 'lucide-react';

interface App { id: string; name: string; dev: string; rating: number; emoji: string; color: string; }

const APPS: App[] = [
  { id: 'whatsapp', name: 'WhatsApp', dev: 'Meta', rating: 4.6, emoji: '💬', color: 'bg-emerald-500' },
  { id: 'zoom', name: 'Zoom', dev: 'Zoom Video', rating: 4.4, emoji: '📹', color: 'bg-sky-500' },
  { id: 'spotify', name: 'Spotify', dev: 'Spotify AB', rating: 4.7, emoji: '🎵', color: 'bg-green-600' },
  { id: 'netflix', name: 'Netflix', dev: 'Netflix Inc.', rating: 4.3, emoji: '🎬', color: 'bg-red-600' },
];

export function StoreSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const [search, setSearch] = useState('');
  const [openApp, setOpenApp] = useState<string | null>(null);
  const [installing, setInstalling] = useState<Record<string, 'idle' | 'installing' | 'done'>>({});

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const visible = APPS.filter((a) => search.trim() === '' || a.name.toLowerCase().includes(search.toLowerCase()));
  const detail = APPS.find((a) => a.id === openApp) || null;

  const install = (id: string) => {
    setInstalling((p) => ({ ...p, [id]: 'installing' }));
    setTimeout(() => setInstalling((p) => ({ ...p, [id]: 'done' })), 900);
  };

  return (
    <SimChrome appName="Microsoft Store" icon={<Store className="w-4 h-4 text-sky-600" />} fullName={fullName} initials={initials}>
      <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 min-h-[440px]">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-700">
          <Store className="w-6 h-6 text-sky-600" />
          <span className="font-semibold">Microsoft Store</span>
          <div className={cn('flex-1 max-w-sm flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 ml-auto', act('search') && ring)}>
            <Search className="w-4 h-4 text-slate-400" />
            <input value={search} onChange={(e) => { setSearch(e.target.value); setOpenApp(null); sim.attempt('search', 'type', e.target.value); }} placeholder="Procurar aplicações" className="flex-1 bg-transparent text-sm outline-none" />
          </div>
        </div>

        {!detail ? (
          <div className="p-4">
            <p className="text-xs text-slate-400 mb-2">{search.trim() ? 'Resultados' : 'Populares'}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {visible.map((a) => {
                const st = installing[a.id] ?? 'idle';
                return (
                  <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
                    <button onClick={() => click('app:' + a.id, () => setOpenApp(a.id))} className={cn('w-12 h-12 rounded-xl text-white text-2xl flex items-center justify-center shrink-0', a.color, act('app:' + a.id) && ring)}>{a.emoji}</button>
                    <div className="flex-1 min-w-0">
                      <button onClick={() => click('app:' + a.id, () => setOpenApp(a.id))} className="text-sm font-semibold block text-left truncate">{a.name}</button>
                      <p className="text-xs text-slate-400 flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400 text-amber-400" /> {a.rating}</p>
                    </div>
                    <button onClick={() => { if (st === 'idle') click('install:' + a.id, () => install(a.id)); }} className={cn('px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap', st === 'done' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40' : 'bg-sky-600 text-white', act('install:' + a.id) && ring)}>
                      {st === 'done' ? <span className="inline-flex items-center gap-1"><Check className="w-3.5 h-3.5" /> Instalada</span> : st === 'installing' ? 'A instalar...' : 'Obter'}
                    </button>
                  </div>
                );
              })}
              {visible.length === 0 && <p className="text-sm text-slate-400 col-span-full text-center py-6">Nenhuma aplicação encontrada.</p>}
            </div>
          </div>
        ) : (
          <div className="p-5">
            <button onClick={() => setOpenApp(null)} className="text-xs text-sky-600 mb-4">← Voltar</button>
            <div className="flex items-center gap-4 mb-4">
              <div className={cn('w-20 h-20 rounded-2xl text-white text-4xl flex items-center justify-center', detail.color)}>{detail.emoji}</div>
              <div><p className="text-xl font-bold">{detail.name}</p><p className="text-sm text-slate-400">{detail.dev}</p><p className="text-xs text-slate-400 flex items-center gap-1 mt-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {detail.rating} • Grátis</p></div>
            </div>
            {(() => {
              const st = installing[detail.id] ?? 'idle';
              return (
                <button onClick={() => { if (st === 'idle') click('btn:install', () => install(detail.id)); else if (st === 'done') click('btn:open', () => {}); }} className={cn('px-6 py-2.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2', st === 'done' ? 'bg-emerald-600 text-white' : 'bg-sky-600 text-white', (st === 'done' ? act('btn:open') : act('btn:install')) && ring)}>
                  {st === 'done' ? 'Abrir' : st === 'installing' ? 'A instalar...' : <><Download className="w-4 h-4" /> Instalar</>}
                </button>
              );
            })()}
            <p className="text-sm text-slate-500 mt-4 leading-relaxed">{detail.name} é uma aplicação popular e segura. Esta é uma loja de treino — não é instalado nada a sério no computador.</p>
          </div>
        )}
      </div>
    </SimChrome>
  );
}
