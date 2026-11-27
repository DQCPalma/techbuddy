'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import { Music, Search, Home, Library, Play, Pause, SkipBack, SkipForward, Heart, Plus } from 'lucide-react';

interface Track { id: string; title: string; artist: string; }

const TRACKS: Track[] = [
  { id: 't1', title: 'Fá-la nana', artist: 'Amália Rodrigues' },
  { id: 't2', title: 'Uma Casa Portuguesa', artist: 'Amália Rodrigues' },
  { id: 't3', title: 'Canto do Mar', artist: 'Dulce Pontes' },
  { id: 't4', title: 'Lisboa Antiga', artist: 'Mariza' },
];

export function SpotifySurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'home' | 'search' | 'library'>('home');
  const [playing, setPlaying] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [creating, setCreating] = useState(false);
  const [plName, setPlName] = useState('');
  const [playlists, setPlaylists] = useState<string[]>(['Favoritas']);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const visible = TRACKS.filter((t) => search.trim() === '' || (t.title + t.artist).toLowerCase().includes(search.toLowerCase()));
  const current = TRACKS.find((t) => t.id === playing) || null;

  return (
    <SimChrome appName="Spotify" icon={<Music className="w-4 h-4 text-green-500" />} fullName={fullName} initials={initials}>
      <div className="bg-slate-950 text-slate-100 min-h-[440px] flex flex-col">
        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <div className="w-44 shrink-0 bg-black p-3 space-y-1">
            <button onClick={() => click('nav:home', () => setView('home'))} className={cn('w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm font-medium hover:bg-white/10', view === 'home' && 'text-white', act('nav:home') && ring)}><Home className="w-4 h-4" /> Início</button>
            <button onClick={() => click('nav:search', () => setView('search'))} className={cn('w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm font-medium hover:bg-white/10', view === 'search' && 'text-white', act('nav:search') && ring)}><Search className="w-4 h-4" /> Procurar</button>
            <button onClick={() => click('nav:library', () => setView('library'))} className={cn('w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm font-medium hover:bg-white/10', view === 'library' && 'text-white', act('nav:library') && ring)}><Library className="w-4 h-4" /> Biblioteca</button>
            <button onClick={() => click('btn:newplaylist', () => setCreating(true))} className={cn('w-full flex items-center gap-2 px-2 py-2 mt-2 rounded-md text-sm font-medium hover:bg-white/10 text-slate-400', act('btn:newplaylist') && ring)}><Plus className="w-4 h-4" /> Criar playlist</button>
            <div className="pt-2 space-y-0.5">
              {playlists.map((p) => <p key={p} className="px-2 py-1 text-xs text-slate-400 truncate">{p}</p>)}
            </div>
          </div>

          {/* Main */}
          <div className="flex-1 overflow-y-auto bg-gradient-to-b from-indigo-950/40 to-slate-950">
            <div className="p-4">
              {(view === 'search') && (
                <div className={cn('flex items-center gap-2 px-3 py-2 rounded-full bg-white text-slate-800 max-w-sm mb-4', act('search') && ring)}>
                  <Search className="w-4 h-4 text-slate-500" />
                  <input value={search} onChange={(e) => { setSearch(e.target.value); sim.attempt('search', 'type', e.target.value); }} placeholder="O que queres ouvir?" className="flex-1 bg-transparent text-sm outline-none" />
                </div>
              )}
              <p className="text-lg font-bold mb-3">{view === 'search' ? 'Resultados' : view === 'library' ? 'A tua biblioteca' : 'Boa tarde'}</p>
              {creating && (
                <div className="mb-4 flex items-center gap-2 max-w-sm">
                  <input value={plName} onChange={(e) => { setPlName(e.target.value); sim.attempt('field:playlistname', 'type', e.target.value); }} placeholder="Nome da playlist" className={cn('flex-1 px-3 py-2 rounded-md bg-white/10 text-sm outline-none', act('field:playlistname') && ring)} />
                  <button onClick={() => click('btn:createplaylist', () => { setPlaylists((p) => [...p, plName || 'Nova playlist']); setCreating(false); setPlName(''); })} className={cn('px-3 py-2 rounded-md bg-green-500 text-black text-sm font-semibold', act('btn:createplaylist') && ring)}>Criar</button>
                </div>
              )}
              <div className="space-y-1">
                {visible.map((t, i) => (
                  <div key={t.id} className={cn('flex items-center gap-3 px-2 py-2 rounded-md hover:bg-white/5 group', act('track:' + t.id) && ring)}>
                    <span className="w-5 text-center text-xs text-slate-400">{i + 1}</span>
                    <button onClick={() => click('play:' + t.id, () => { setPlaying(t.id); setIsPlaying(true); })} className={cn('w-9 h-9 rounded bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0', act('play:' + t.id) && ring)}><Play className="w-4 h-4 fill-white" /></button>
                    <button onClick={() => click('track:' + t.id, () => { setPlaying(t.id); setIsPlaying(true); })} className="flex-1 min-w-0 text-left"><p className={cn('text-sm font-medium truncate', playing === t.id && 'text-green-400')}>{t.title}</p><p className="text-xs text-slate-400 truncate">{t.artist}</p></button>
                    <button onClick={() => click('like:' + t.id, () => setLiked((l) => ({ ...l, [t.id]: !l[t.id] })))} className={cn('p-1', liked[t.id] && 'text-green-500', act('like:' + t.id) && ring)}><Heart className={cn('w-4 h-4', liked[t.id] && 'fill-green-500')} /></button>
                  </div>
                ))}
                {visible.length === 0 && <p className="text-sm text-slate-400">Nada encontrado. Tenta outra pesquisa.</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Player bar */}
        <div className="h-16 shrink-0 bg-slate-900 border-t border-white/10 flex items-center px-4 gap-4">
          <div className="flex items-center gap-2 w-40 min-w-0">
            {current && <><span className="w-10 h-10 rounded bg-gradient-to-br from-indigo-500 to-purple-600 shrink-0" /><div className="min-w-0"><p className="text-xs font-medium truncate">{current.title}</p><p className="text-[11px] text-slate-400 truncate">{current.artist}</p></div></>}
          </div>
          <div className="flex-1 flex items-center justify-center gap-4">
            <button onClick={() => click('btn:prev', () => {})} className={cn('text-slate-300', act('btn:prev') && ring)}><SkipBack className="w-5 h-5" /></button>
            <button onClick={() => click(isPlaying ? 'btn:pause' : 'btn:play', () => setIsPlaying((v) => !v))} className={cn('w-9 h-9 rounded-full bg-white text-black flex items-center justify-center', (act('btn:play') || act('btn:pause')) && ring)}>{isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black" />}</button>
            <button onClick={() => click('btn:next', () => {})} className={cn('text-slate-300', act('btn:next') && ring)}><SkipForward className="w-5 h-5" /></button>
          </div>
          <div className="w-40" />
        </div>
      </div>
    </SimChrome>
  );
}
