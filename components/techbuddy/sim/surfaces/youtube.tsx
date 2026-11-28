'use client';

import { useState } from 'react';
import {
  Search, Play, Pause, Volume2, VolumeX, Subtitles, Maximize2, Minimize2,
  ThumbsUp, Share2, Bookmark, Check, Home, Clock, Bell, Copy,
} from 'lucide-react';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { cn } from '@/lib/utils';
import type { SurfaceProps } from '@/lib/sim/types';
import { normalizeText, useSim } from '../sim-context';
import { BrowserWindow } from '../ui/browser-window';
import { HIGHLIGHT } from '../ui/highlight';

interface VideoItem {
  id: string;
  title: string;
  channel: string;
  views: string;
  duration: string;
  gradient: string;
}

const VIDEOS: VideoItem[] = [
  { id: 'v1', title: 'Bolo de Laranja Fofinho — Receita Tradicional', channel: 'Cozinha da Avó', views: '142 mil visualizações', duration: '8:24', gradient: 'from-amber-400 to-orange-500' },
  { id: 'v2', title: 'Fado de Lisboa ao Vivo — Guitarra Portuguesa', channel: 'Música Portuguesa', views: '89 mil visualizações', duration: '12:10', gradient: 'from-indigo-500 to-slate-800' },
  { id: 'v3', title: 'Exercícios Suaves de Alongamento em Casa', channel: 'Saúde Ativa', views: '210 mil visualizações', duration: '15:00', gradient: 'from-emerald-400 to-teal-600' },
];

export function YoutubeSurface({ scenario, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [openId, setOpenId] = useState<string | null>(data.startVideo ?? null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [subscribed, setSubscribed] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [shareOpen, setShareOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<Record<string, string[]>>({});
  const [view, setView] = useState<'home' | 'watchlater'>('home');

  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const visible = VIDEOS.filter((v) => {
    if (view === 'watchlater') return !!saved[v.id];
    if (!submitted) return true;
    return normalizeText(`${v.title} ${v.channel}`).includes(normalizeText(submitted));
  });
  const current = VIDEOS.find((v) => v.id === openId) ?? null;

  return (
    <BrowserWindow tabs={[{ title: current ? `${current.title} - YouTube` : 'YouTube', icon: <AppLogo app="youtube" alt="" className="size-4" /> }]} url={current ? `youtube.com/watch?v=${current.id}` : 'youtube.com'} initials={initials} canGoBack={false}>
      <div className="relative bg-white text-slate-900 min-h-[460px] flex flex-col">
        {/* Top bar */}
        <div className="flex items-center gap-3 px-4 py-2 border-b border-slate-200">
          <button
            type="button"
            onClick={() => click('nav:home', () => { setOpenId(null); setView('home'); setSubmitted(''); setQuery(''); setShareOpen(false); })}
            className={cn('flex items-center gap-1.5 font-bold text-base tracking-tight rounded-lg px-1.5 py-1 hover:bg-slate-100', hl('nav:home'))}
          >
            <AppLogo app="youtube" alt="" className="size-6" />
            <span>YouTube</span>
          </button>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (query.trim() && sim.attempt('search', 'key', 'Enter')) {
                setSubmitted(query.trim());
                setOpenId(null);
                setView('home');
              }
            }}
            className="flex-1 max-w-md mx-auto flex"
          >
            <input
              type="search"
              aria-label="Pesquisar"
              value={query}
              onChange={(e) => { setQuery(e.target.value); sim.attempt('search', 'type', e.target.value); }}
              placeholder="Pesquisar"
              className={cn('flex-1 min-w-0 rounded-l-full border border-slate-300 px-4 py-1.5 text-sm outline-none focus:border-blue-500', hl('search'))}
            />
            <button type="submit" aria-label="Pesquisar no YouTube" className="rounded-r-full border border-l-0 border-slate-300 bg-slate-100 px-4 hover:bg-slate-200">
              <Search className="size-4 text-slate-700" />
            </button>
          </form>
        </div>

        <div className="flex flex-1 min-h-0">
          {/* Left sidebar */}
          <aside className="hidden sm:flex w-40 shrink-0 flex-col gap-1 border-r border-slate-200 p-2 text-sm">
            <button type="button" onClick={() => click('nav:home', () => { setOpenId(null); setView('home'); setSubmitted(''); setQuery(''); })} className={cn('flex items-center gap-2.5 rounded-lg px-3 py-2 text-left hover:bg-slate-100', view === 'home' && !openId && 'bg-slate-100 font-semibold', hl('nav:home'))}>
              <Home className="size-4" /> Início
            </button>
            <button type="button" onClick={() => click('nav:watchlater', () => { setOpenId(null); setView('watchlater'); })} className={cn('flex items-center gap-2.5 rounded-lg px-3 py-2 text-left hover:bg-slate-100', view === 'watchlater' && !openId && 'bg-slate-100 font-semibold', hl('nav:watchlater'))}>
              <Clock className="size-4" /> Ver mais tarde
            </button>
          </aside>

          {/* Main area */}
          <div className="flex-1 overflow-y-auto max-h-[440px] p-4">
            {!current ? (
              <div>
                <h3 className="text-sm font-semibold text-slate-600 mb-3">
                  {view === 'watchlater' ? 'Ver mais tarde' : submitted ? `Resultados para «${submitted}»` : 'Recomendados'}
                </h3>
                {visible.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">Sem vídeos nesta lista.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {visible.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => click('video:' + v.id, () => { setOpenId(v.id); setPlaying(true); setShareOpen(false); setCopied(false); })}
                        className={cn('text-left rounded-xl overflow-hidden border border-slate-200 hover:border-slate-300 bg-white', hl('video:' + v.id))}
                      >
                        <div className={cn('relative aspect-video bg-gradient-to-br flex items-center justify-center', v.gradient)}>
                          <Play className="size-10 text-white/90 fill-white/90 drop-shadow" />
                          <span className="absolute bottom-1.5 right-1.5 rounded bg-black/80 px-1.5 py-0.5 text-[11px] font-medium text-white">{v.duration}</span>
                        </div>
                        <div className="p-2.5">
                          <p className="text-sm font-semibold line-clamp-2 leading-snug">{v.title}</p>
                          <p className="text-xs text-slate-600 mt-1">{v.channel}</p>
                          <p className="text-[11px] text-slate-500">{v.views}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="max-w-2xl mx-auto space-y-3">
                {/* Video player */}
                <div className={cn('relative rounded-xl overflow-hidden bg-gradient-to-br text-white', current.gradient, fullscreen ? 'h-72' : 'aspect-video')}>
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <p className="font-semibold text-lg drop-shadow">{current.title}</p>
                    <p className="text-xs text-white/85 mt-1">{playing ? 'A reproduzir…' : 'Em pausa'}</p>
                    {captions && (
                      <p className="mt-4 rounded bg-black/80 px-3 py-1 text-xs text-white">
                        [Legendas] Bem-vindos! Hoje vamos passo a passo…
                      </p>
                    )}
                  </div>
                  {/* Player controls */}
                  <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/80 to-transparent px-3 py-2">
                    <button
                      type="button"
                      aria-label={playing ? 'Pausa' : 'Reproduzir'}
                      onClick={() => click(playing ? 'btn:pause' : 'btn:play', () => setPlaying((p) => !p))}
                      className={cn('p-1.5 rounded hover:bg-white/20', (sim.isActive('btn:pause') || sim.isActive('btn:play')) && HIGHLIGHT)}
                    >
                      {playing ? <Pause className="size-4 fill-white" /> : <Play className="size-4 fill-white" />}
                    </button>
                    <button
                      type="button"
                      aria-label={muted ? 'Ativar som' : 'Desativar som'}
                      onClick={() => click('btn:mute', () => setMuted((m) => !m))}
                      className={cn('p-1.5 rounded hover:bg-white/20', hl('btn:mute'))}
                    >
                      {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                    </button>
                    <span className="text-[11px] ml-1">{current.duration}</span>
                    <div className="ml-auto flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Legendas"
                        title="Legendas (CC)"
                        aria-pressed={captions}
                        onClick={() => click('btn:captions', () => setCaptions((c) => !c))}
                        className={cn('p-1.5 rounded hover:bg-white/20', captions && 'bg-white/25 underline', hl('btn:captions'))}
                      >
                        <Subtitles className="size-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={fullscreen ? 'Sair do ecrã inteiro' : 'Ecrã inteiro'}
                        onClick={() => click('btn:fullscreen', () => setFullscreen((f) => !f))}
                        className={cn('p-1.5 rounded hover:bg-white/20', hl('btn:fullscreen'))}
                      >
                        {fullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Title & Actions */}
                <h2 className="text-base font-bold">{current.title}</h2>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold mr-1">{current.channel}</span>
                  <button
                    type="button"
                    onClick={() => click('btn:subscribe', () => setSubscribed((s) => ({ ...s, [current.channel]: !s[current.channel] })))}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold',
                      subscribed[current.channel] ? 'bg-slate-200 text-slate-900' : 'bg-slate-900 text-white hover:bg-slate-800',
                      hl('btn:subscribe'),
                    )}
                  >
                    {subscribed[current.channel] ? <><Bell className="size-3.5" /> Subscrito</> : 'Subscrever'}
                  </button>
                  <div className="flex flex-wrap items-center gap-1.5 ml-auto relative">
                    <button
                      type="button"
                      onClick={() => click('btn:like', () => setLiked((l) => ({ ...l, [current.id]: !l[current.id] })))}
                      className={cn('inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-slate-200 px-3 py-1.5 text-xs font-medium', liked[current.id] && 'bg-blue-100 text-blue-700', hl('btn:like'))}
                    >
                      <ThumbsUp className={cn('size-3.5', liked[current.id] && 'fill-blue-700')} /> Gosto
                    </button>
                    <button
                      type="button"
                      onClick={() => click('btn:share', () => setShareOpen((o) => !o))}
                      className={cn('inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-slate-200 px-3 py-1.5 text-xs font-medium', hl('btn:share'))}
                    >
                      <Share2 className="size-3.5" /> Partilhar
                    </button>
                    <button
                      type="button"
                      onClick={() => click('btn:save', () => setSaved((s) => ({ ...s, [current.id]: !s[current.id] })))}
                      className={cn('inline-flex items-center gap-1.5 rounded-full bg-slate-100 hover:bg-slate-200 px-3 py-1.5 text-xs font-medium', saved[current.id] && 'bg-emerald-100 text-emerald-800', hl('btn:save'))}
                    >
                      {saved[current.id] ? <><Check className="size-3.5" /> Guardado</> : <><Bookmark className="size-3.5" /> Guardar</>}
                    </button>
                    {shareOpen && (
                      <div role="dialog" aria-label="Partilhar vídeo" className="absolute right-0 top-full mt-1 z-30 w-64 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
                        <p className="text-xs font-semibold mb-2">Partilhar ligação</p>
                        <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5">
                          <span className="text-xs truncate flex-1 text-slate-600">youtu.be/{current.id}</span>
                          <button
                            type="button"
                            onClick={() => click('btn:copylink', () => { setCopied(true); setShareOpen(false); })}
                            className={cn('inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 text-xs font-semibold text-white', hl('btn:copylink'))}
                          >
                            <Copy className="size-3" /> {copied ? 'Copiado' : 'Copiar'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Comments */}
                <div className="pt-2 border-t border-slate-200 space-y-2">
                  <p className="text-xs font-semibold text-slate-700">Comentários</p>
                  <div className="flex items-center gap-2">
                    <input
                      aria-label="Adicionar um comentário"
                      value={commentText}
                      onChange={(e) => { setCommentText(e.target.value); sim.attempt('field:comment', 'type', e.target.value); }}
                      placeholder="Adiciona um comentário..."
                      className={cn('flex-1 border-b border-slate-300 py-1 text-sm outline-none focus:border-slate-900', hl('field:comment'))}
                    />
                    <button
                      type="button"
                      disabled={!commentText.trim()}
                      onClick={() => click('btn:comment', () => {
                        setComments((cm) => ({ ...cm, [current.id]: [...(cm[current.id] ?? []), commentText.trim()] }));
                        setCommentText('');
                      })}
                      className={cn('rounded-full bg-blue-600 disabled:bg-slate-200 disabled:text-slate-400 px-3 py-1 text-xs font-semibold text-white', hl('btn:comment'))}
                    >
                      Comentar
                    </button>
                  </div>
                  {(comments[current.id] ?? []).map((c, i) => (
                    <p key={i} className="text-xs bg-slate-50 rounded-lg px-3 py-1.5">{c}</p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </BrowserWindow>
  );
}
