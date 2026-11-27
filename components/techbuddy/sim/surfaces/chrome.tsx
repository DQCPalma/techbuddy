'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import {
  ArrowLeft, ArrowRight, RotateCw, Home, Star, Lock, Plus, Search, Globe,
} from 'lucide-react';

// A simplified but realistic Chrome-like browser. Typing a web address and
// pressing "Ir" navigates to a matching page; a Google home lets the learner
// search and open results. Bookmarks can be saved with the star.

type PageId = 'newtab' | 'google' | 'results' | 'cp' | 'meteo' | 'cm';

const PAGES: Record<PageId, { url: string; title: string }> = {
  newtab: { url: '', title: 'Novo separador' },
  google: { url: 'google.pt', title: 'Google' },
  results: { url: 'google.pt/search', title: 'Pesquisa Google' },
  cp: { url: 'cp.pt', title: 'CP — Comboios de Portugal' },
  meteo: { url: 'ipma.pt', title: 'Meteorologia — IPMA' },
  cm: { url: 'continente.pt', title: 'Continente Online' },
};

function matchPage(input: string): PageId {
  const v = input.toLowerCase();
  if (v.includes('google')) return 'google';
  if (v.includes('cp.pt') || v.includes('comboio')) return 'cp';
  if (v.includes('ipma') || v.includes('meteo') || v.includes('tempo')) return 'meteo';
  if (v.includes('continente')) return 'cm';
  return 'google';
}

export function ChromeSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [page, setPage] = useState<PageId>(data.startPage ?? 'newtab');
  const [addr, setAddr] = useState('');
  const [history, setHistory] = useState<PageId[]>(['newtab']);
  const [query, setQuery] = useState('');
  const [bookmarked, setBookmarked] = useState(false);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const go = (p: PageId) => { setPage(p); setHistory((h) => [...h, p]); setBookmarked(false); };
  const navUrl = PAGES[page].url;

  return (
    <SimChrome appName="Google Chrome" icon={<Globe className="w-4 h-4 text-sky-500" />} fullName={fullName} initials={initials}>
      <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">
        {/* Tab strip */}
        <div className="flex items-end gap-1 px-2 pt-2 bg-slate-100 dark:bg-slate-800">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-t-lg bg-white dark:bg-slate-900 text-xs max-w-[180px]">
            <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{PAGES[page].title}</span>
          </div>
          <button onClick={() => click('btn:newtab', () => { setPage('newtab'); setAddr(''); })} className={cn('p-1.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-700', act('btn:newtab') && ring)} title="Novo separador"><Plus className="w-3.5 h-3.5" /></button>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-200 dark:border-slate-700">
          <button onClick={() => click('btn:back', () => { setHistory((h) => { if (h.length > 1) { const nh = h.slice(0, -1); setPage(nh[nh.length - 1]); return nh; } return h; }); })} className={cn('p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800', act('btn:back') && ring)}><ArrowLeft className="w-4 h-4" /></button>
          <button className="p-1.5 rounded-full text-slate-300"><ArrowRight className="w-4 h-4" /></button>
          <button onClick={() => click('btn:reload', () => {})} className={cn('p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800', act('btn:reload') && ring)}><RotateCw className="w-4 h-4" /></button>
          <button onClick={() => click('btn:home', () => go('google'))} className={cn('p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800', act('btn:home') && ring)}><Home className="w-4 h-4" /></button>
          <div className={cn('flex-1 flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800', act('address') && ring)}>
            <Lock className="w-3.5 h-3.5 text-slate-400" />
            <input
              value={act('address') ? addr : (addr || navUrl)}
              onChange={(e) => { setAddr(e.target.value); sim.attempt('address', 'type', e.target.value); }}
              onKeyDown={(e) => { if (e.key === 'Enter' && addr.trim()) go(matchPage(addr)); }}
              placeholder="Escreve um endereço ou pesquisa"
              className="flex-1 bg-transparent text-sm outline-none"
            />
            <button onClick={() => click('btn:go', () => { if (addr.trim()) go(matchPage(addr)); })} className={cn('text-xs font-medium text-sky-600 px-2 py-0.5 rounded', act('btn:go') && ring)}>Ir</button>
          </div>
          <button onClick={() => click('btn:bookmark', () => setBookmarked(true))} className={cn('p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800', bookmarked && 'text-amber-500', act('btn:bookmark') && ring)}><Star className={cn('w-4 h-4', bookmarked && 'fill-amber-500')} /></button>
        </div>

        {/* Page content */}
        <div className="h-[360px] overflow-y-auto">
          {page === 'newtab' && (
            <div className="h-full flex flex-col items-center justify-center gap-4">
              <p className="text-3xl font-bold tracking-tight text-slate-300 dark:text-slate-600">Novo separador</p>
              <p className="text-sm text-slate-400">Escreve um endereço na barra de cima para abrires um site.</p>
            </div>
          )}
          {page === 'google' && (
            <div className="h-full flex flex-col items-center justify-center gap-5 px-6">
              <p className="text-5xl font-bold tracking-tight"><span className="text-sky-500">G</span><span className="text-red-500">o</span><span className="text-amber-500">o</span><span className="text-sky-500">g</span><span className="text-emerald-500">l</span><span className="text-red-500">e</span></p>
              <div className={cn('w-full max-w-md flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-300 dark:border-slate-700 shadow-sm', act('search') && ring)}>
                <Search className="w-4 h-4 text-slate-400" />
                <input value={query} onChange={(e) => { setQuery(e.target.value); sim.attempt('search', 'type', e.target.value); }} onKeyDown={(e) => { if (e.key === 'Enter' && query.trim()) go('results'); }} placeholder="Pesquisar no Google" className="flex-1 bg-transparent text-sm outline-none" />
              </div>
              <button onClick={() => click('btn:googlesearch', () => { if (query.trim()) go('results'); })} className={cn('px-4 py-2 rounded-md bg-slate-100 dark:bg-slate-800 text-sm font-medium', act('btn:googlesearch') && ring)}>Pesquisa Google</button>
            </div>
          )}
          {page === 'results' && (
            <div className="p-5 space-y-4 max-w-2xl">
              <p className="text-xs text-slate-400">Cerca de 2 340 000 resultados</p>
              <button onClick={() => click('result:r1', () => go('cp'))} className={cn('block text-left w-full p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800', act('result:r1') && ring)}>
                <p className="text-xs text-emerald-700">cp.pt</p>
                <p className="text-lg text-sky-700 dark:text-sky-400 font-medium">CP — Comboios de Portugal</p>
                <p className="text-sm text-slate-500">Compra bilhetes, consulta horários e preços dos comboios em Portugal.</p>
              </button>
              <button onClick={() => click('result:r2', () => go('meteo'))} className={cn('block text-left w-full p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800', act('result:r2') && ring)}>
                <p className="text-xs text-emerald-700">ipma.pt</p>
                <p className="text-lg text-sky-700 dark:text-sky-400 font-medium">Meteorologia — Previsão do tempo</p>
                <p className="text-sm text-slate-500">Previsão do estado do tempo para hoje e para os próximos dias.</p>
              </button>
            </div>
          )}
          {(page === 'cp' || page === 'meteo' || page === 'cm') && (
            <div className="p-6">
              <div className="rounded-xl bg-gradient-to-br from-sky-600 to-indigo-600 text-white p-6 mb-4">
                <p className="text-2xl font-bold">{PAGES[page].title}</p>
                <p className="text-sm text-white/80 mt-1">{PAGES[page].url}</p>
              </div>
              <p className="text-sm text-slate-500">Chegaste ao site com sucesso. Esta é uma página de treino segura.</p>
            </div>
          )}
        </div>
      </div>
    </SimChrome>
  );
}
