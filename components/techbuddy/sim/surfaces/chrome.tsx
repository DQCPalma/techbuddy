'use client';

import { useState } from 'react';
import { Globe, Search } from 'lucide-react';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { cn } from '@/lib/utils';
import type { SurfaceProps } from '@/lib/sim/types';
import { useSim } from '../sim-context';
import { BrowserWindow } from '../ui/browser-window';
import { HIGHLIGHT } from '../ui/highlight';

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

interface Tab {
  pages: PageId[];
  position: number;
}

export function ChromeSurface({ scenario, initials }: SurfaceProps) {
  const sim = useSim();
  const [tabs, setTabs] = useState<Tab[]>([{ pages: [scenario.data?.startPage ?? 'newtab'], position: 0 }]);
  const [activeTab, setActiveTab] = useState(0);
  const [addr, setAddr] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [reload, setReload] = useState(0);
  const [bookmarks, setBookmarks] = useState<PageId[]>([]);
  const [marking, setMarking] = useState(false);
  const tab = tabs[activeTab];
  const page = tab.pages[tab.position];
  const navUrl = PAGES[page].url;
  const act = (id: string) => sim.isActive(id);
  const ring = HIGHLIGHT;
  const click = (id: string, effect: () => void) => { if (sim.attempt(id, 'click')) effect(); };

  function changeTab(next: Tab) {
    setTabs((previous) => previous.map((item, index) => index === activeTab ? next : item));
    setAddr(null);
    setMarking(false);
  }

  function go(next: PageId) {
    changeTab({ pages: [...tab.pages.slice(0, tab.position + 1), next], position: tab.position + 1 });
  }

  return (
    <BrowserWindow
      tabs={tabs.map((item) => ({
        title: PAGES[item.pages[item.position]].title,
        icon: item.pages[item.position] === 'newtab' ? <AppLogo app="google-chrome" alt="" className="size-4" /> : <Globe className="size-3.5 text-slate-500" />,
      }))}
      activeTab={activeTab}
      url={navUrl}
      initials={initials}
      canGoBack={tab.position > 0}
      canGoForward={tab.position < tab.pages.length - 1}
      onBack={() => changeTab({ ...tab, position: tab.position - 1 })}
      onForward={() => changeTab({ ...tab, position: tab.position + 1 })}
      onReload={() => setReload((previous) => previous + 1)}
      onNewTab={() => {
        setTabs((previous) => [...previous, { pages: ['newtab'], position: 0 }]);
        setActiveTab(tabs.length);
        setAddr(null);
        setMarking(false);
      }}
      onTab={(index) => { setActiveTab(index); setAddr(null); setMarking(false); }}
      onCloseTab={(index) => {
        if (tabs.length <= 1) return;
        setTabs((previous) => previous.filter((_, item) => index !== item));
        setActiveTab(Math.max(0, index <= activeTab ? activeTab - 1 : activeTab));
        setAddr(null);
        setMarking(false);
      }}
      starred={marking || bookmarks.includes(page)}
      onStar={() => setMarking(true)}
      addressBar={
        <input
          aria-label="Barra de endereço"
          autoFocus={page === 'newtab'}
          value={addr ?? navUrl}
          onFocus={(event) => event.target.select()}
          onChange={(event) => { setAddr(event.target.value); sim.attempt('browser:address', 'type', event.target.value); }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && addr?.trim() && sim.attempt('browser:address', 'key', 'Enter')) {
              go(matchPage(addr));
              event.currentTarget.blur();
            }
          }}
          placeholder="Pesquise no Google ou escreva um URL"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none"
        />
      }
    >
      {marking && (
        <div role="dialog" aria-label="Marcador adicionado" className="absolute right-3 top-2 z-30 w-72 rounded-xl border border-slate-200 bg-white p-4 shadow-lg">
          <p className="font-semibold">Marcador adicionado</p>
          <p className="mt-1 text-sm text-slate-700">{PAGES[page].title}</p>
          <button type="button" onClick={() => click('dialog:bookmark-done', () => { setBookmarks((previous) => [...previous, page]); setMarking(false); })} className={cn('mt-4 rounded-lg bg-blue-800 px-4 py-2 text-white', act('dialog:bookmark-done') && ring)}>Concluído</button>
        </div>
      )}
    {/* Page content */}
    <div className="h-[360px] overflow-y-auto" key={reload}>
      {page === 'newtab' && (
        <div className="h-full flex flex-col items-center justify-center gap-4">
          <p className="text-3xl font-bold tracking-tight text-slate-300">Novo separador</p>
          <p className="text-sm text-slate-400">Escreve um endereço na barra de cima para abrires um site.</p>
        </div>
      )}
      {page === 'google' && (
        <div className="h-full flex flex-col items-center justify-center gap-5 px-6">
          <AppLogo app="google" className="size-14" />
          <div className={cn('w-full max-w-md flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-300 shadow-sm', act('search') && ring)}>
            <Search className="w-4 h-4 text-slate-400" />
            <input value={query} onChange={(e) => { setQuery(e.target.value); sim.attempt('search', 'type', e.target.value); }} onKeyDown={(e) => { if (e.key === 'Enter' && query.trim() && sim.attempt('search', 'key', 'Enter')) go('results'); }} placeholder="Pesquisar no Google" className="flex-1 bg-transparent text-sm outline-none" />
          </div>
                      </div>
      )}
      {page === 'results' && (
        <div className="p-5 space-y-4 max-w-2xl">
          <p className="text-sm text-slate-600">Resultados da pesquisa</p>
          <button onClick={() => click('result:r1', () => go('cp'))} className={cn('block text-left w-full p-2 rounded-lg hover:bg-slate-50', act('result:r1') && ring)}>
            <p className="text-xs text-emerald-700">cp.pt</p>
            <p className="text-lg text-sky-700 font-medium">CP — Comboios de Portugal</p>
            <p className="text-sm text-slate-500">Compra bilhetes, consulta horários e preços dos comboios em Portugal.</p>
          </button>
          <button onClick={() => click('result:r2', () => go('meteo'))} className={cn('block text-left w-full p-2 rounded-lg hover:bg-slate-50', act('result:r2') && ring)}>
            <p className="text-xs text-emerald-700">ipma.pt</p>
            <p className="text-lg text-sky-700 font-medium">Meteorologia — Previsão do tempo</p>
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
    </BrowserWindow>
  );
}
