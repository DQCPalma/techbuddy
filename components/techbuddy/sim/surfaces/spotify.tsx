'use client';

import { useState } from 'react';
import { Check, CirclePlus, Ellipsis, Home, Library, ListMusic, Pause, Play, Plus, Search, SkipBack, SkipForward } from 'lucide-react';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { cn } from '@/lib/utils';
import type { SurfaceProps } from '@/lib/sim/types';
import { normalizeText, useSim } from '../sim-context';
import { BrowserWindow } from '../ui/browser-window';
import { HIGHLIGHT } from '../ui/highlight';

interface Track { id: string; title: string; artist: string; }

const TRACKS: Track[] = [
  { id: 't1', title: 'Fá-la nana', artist: 'Amália Rodrigues' },
  { id: 't2', title: 'Uma Casa Portuguesa', artist: 'Amália Rodrigues' },
  { id: 't3', title: 'Canto do Mar', artist: 'Dulce Pontes' },
  { id: 't4', title: 'Lisboa Antiga', artist: 'Mariza' },
];

export function SpotifySurface({ initials }: SurfaceProps) {
  const sim = useSim();
  const [query, setQuery] = useState('');
  const [playing, setPlaying] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [playlistMenu, setPlaylistMenu] = useState(false);
  const [playlist, setPlaylist] = useState<string | null>(null);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [rename, setRename] = useState(false);
  const [name, setName] = useState('');
  const [trackMenu, setTrackMenu] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [playlistTracks, setPlaylistTracks] = useState<string[]>([]);
  const visible = TRACKS.filter((track) => showPlaylist
    ? playlistTracks.includes(track.id)
    : normalizeText(`${track.title} ${track.artist}`).includes(normalizeText(query)));
  const current = playing === null ? null : TRACKS[playing];
  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const control = 'rounded-lg p-2 text-slate-200 hover:bg-white/10 hover:text-white';

  function click(id: string, effect: () => void) {
    if (sim.attempt(id, 'click')) effect();
  }

  function skip(delta: number) {
    if (playing === null) return;
    setPlaying((playing + delta + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  }

  return (
    <BrowserWindow tabs={[{ title: 'Spotify', icon: <AppLogo app="spotify" alt="" className="size-4" /> }]} url="open.spotify.com" initials={initials} canGoBack={false}>
      <div className="flex min-h-[420px] flex-col gap-2 bg-[#121318] p-2 text-white">
        <div className="flex items-center gap-3 px-2 py-1">
          <AppLogo app="spotify" alt="" className="size-7 shrink-0" />
          <button type="button" aria-label="Início" onClick={() => { setQuery(''); setShowPlaylist(false); }} className={control}><Home className="size-5" /></button>
          <label className={cn('flex w-full max-w-md items-center gap-2 rounded-full bg-[#252830] px-3 py-2', (sim.isActive('search') || sim.isActive('nav:search')) && HIGHLIGHT)}>
            <Search className="size-5 shrink-0" />
            <input
              type="search"
              aria-label="O que queres ouvir?"
              placeholder="O que queres ouvir?"
              value={query}
              onFocus={() => { if (sim.step?.target === 'nav:search') sim.attempt('nav:search', 'click'); setShowPlaylist(false); }}
              onChange={(event) => { setQuery(event.target.value); sim.attempt('search', 'type', event.target.value); }}
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
          </label>
        </div>
        <div className="flex flex-1 flex-col gap-2 sm:flex-row">
          <aside className="relative space-y-2 rounded-xl bg-[#1c1f26] p-3 sm:w-48">
            <div className="flex items-center justify-between gap-1">
              <p className="flex items-center gap-2 font-semibold"><Library className="size-4" /> A tua Biblioteca</p>
              <button type="button" aria-label="Criar" title="Criar" aria-expanded={playlistMenu} onClick={() => click('btn:newplaylist', () => setPlaylistMenu(!playlistMenu))} className={cn(control, hl('btn:newplaylist'))}><Plus className="size-5" /></button>
            </div>
            {playlistMenu && (
              <div className="absolute right-2 top-12 z-20 rounded-lg border border-white/15 bg-[#292c33] p-1 shadow-xl">
                <button type="button" onClick={() => click('menu:create-playlist', () => { setPlaylist('A minha playlist n.º 1'); setPlaylistMenu(false); setShowPlaylist(true); })} className={cn(control, 'flex w-full items-center gap-2', hl('menu:create-playlist'))}><ListMusic className="size-4" /> Playlist</button>
              </div>
            )}
            <p className="px-2 text-xs text-slate-300">Músicas apreciadas</p>
            {playlist && <button type="button" onClick={() => setShowPlaylist(true)} className={cn(control, 'block truncate text-left')}>{playlist}</button>}
          </aside>
          <div className="min-w-0 flex-1 rounded-xl bg-[#20242d] p-4">
            <div className="mb-3 flex items-center gap-2">
              <h3 className="truncate text-lg font-semibold">
                {showPlaylist ? <button type="button" title="Editar detalhes" onClick={() => click('btn:edit-playlist', () => { setName(playlist ?? ''); setRename(true); })} className={cn('rounded text-left hover:underline', hl('btn:edit-playlist'))}>{playlist}</button> : query ? 'Resultados da pesquisa' : 'Músicas'}
              </h3>
            </div>
            {showPlaylist && playlistTracks.length === 0 && <p className="text-sm text-slate-300">Procura músicas para adicionar à playlist.</p>}
            {visible.map((track) => (
              <div key={track.id} className="relative flex min-h-12 items-center gap-2 rounded-lg px-2 hover:bg-white/5">
                <button type="button" aria-label={`Reproduzir ${track.title}`} onClick={() => click('play:' + track.id, () => { setPlaying(TRACKS.indexOf(track)); setIsPlaying(true); })} className={cn(control, hl('play:' + track.id))}><Play className="size-4 fill-current" /></button>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{track.title}</p>
                  <p className="truncate text-xs text-slate-300">{track.artist}</p>
                </div>
                <button type="button" aria-label={`Guardar ${track.title}`} title="Guardar" onClick={() => click('like:' + track.id, () => setSaved((previous) => previous.includes(track.id) ? previous : [...previous, track.id]))} className={cn(control, hl('like:' + track.id))}>{saved.includes(track.id) ? <Check className="size-5 text-green-400" /> : <CirclePlus className="size-5" />}</button>
                <button type="button" aria-label={`Mais opções de ${track.title}`} title="Mais opções" onClick={() => click('track-menu:' + track.id, () => { setTrackMenu(track.id); setAdding(false); })} className={cn(control, hl('track-menu:' + track.id))}><Ellipsis className="size-5" /></button>
                {trackMenu === track.id && (
                  <div className="absolute right-2 top-full z-20 grid rounded-lg border border-white/15 bg-[#292c33] p-1 shadow-xl">
                    {adding && playlist ? (
                      <button type="button" onClick={() => click('menu:choose-playlist', () => { setPlaylistTracks((previous) => [...new Set([...previous, track.id])]); setTrackMenu(null); setShowPlaylist(true); })} className={cn(control, hl('menu:choose-playlist'))}>{playlist}</button>
                    ) : (
                      <button type="button" onClick={() => click('menu:add-to-playlist', () => setAdding(true))} className={cn(control, hl('menu:add-to-playlist'))}>Adicionar à playlist</button>
                    )}
                  </div>
                )}
              </div>
            ))}
            {!showPlaylist && visible.length === 0 && <p className="text-sm text-slate-300">Sem resultados.</p>}
          </div>
        </div>
        <div className="flex min-h-14 items-center gap-2 px-2">
          <div className="w-32 min-w-0">
            <p className="truncate font-medium">{current?.title}</p>
            <p className="truncate text-xs text-slate-300">{current?.artist}</p>
          </div>
          <div className="flex flex-1 items-center justify-center gap-2">
            <button type="button" aria-label="Anterior" disabled={!current} onClick={() => click('btn:prev', () => skip(-1))} className={cn(control, hl('btn:prev'))}><SkipBack className="size-5" /></button>
            <button type="button" aria-label={isPlaying ? 'Pausa' : 'Reproduzir'} disabled={!current} onClick={() => click(isPlaying ? 'btn:pause' : 'btn:play', () => setIsPlaying(!isPlaying))} className={cn('grid size-9 place-items-center rounded-full bg-white text-black', (sim.isActive('btn:play') || sim.isActive('btn:pause')) && HIGHLIGHT)}>
              {isPlaying ? <Pause className="size-4 fill-current" /> : <Play className="size-4 fill-current" />}
            </button>
            <button type="button" aria-label="Seguinte" disabled={!current} onClick={() => click('btn:next', () => skip(1))} className={cn(control, hl('btn:next'))}><SkipForward className="size-5" /></button>
          </div>
          <div className="hidden w-32 sm:block" />
        </div>
        {rename && (
          <div className="absolute inset-0 z-30 grid place-items-center bg-black/50 p-4">
            <section role="dialog" aria-label="Editar detalhes" className="w-full max-w-sm space-y-3 rounded-xl border border-white/15 bg-[#292c33] p-5 shadow-xl">
              <h3 className="text-lg font-semibold">Editar detalhes</h3>
              <label className="block">Nome
                <input autoFocus value={name} onFocus={(event) => event.target.select()} onChange={(event) => { setName(event.target.value); sim.attempt('field:playlistname', 'type', event.target.value); }} className={cn('mt-1 block w-full rounded-md bg-white/10 px-3 py-2', hl('field:playlistname'))} />
              </label>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setRename(false)} className={control}>Cancelar</button>
                <button type="button" onClick={() => click('btn:createplaylist', () => { setPlaylist(name.trim()); setRename(false); })} className={cn('rounded-full bg-white px-4 py-2 font-semibold text-black', hl('btn:createplaylist'))}>Guardar</button>
              </div>
            </section>
          </div>
        )}
      </div>
    </BrowserWindow>
  );
}
