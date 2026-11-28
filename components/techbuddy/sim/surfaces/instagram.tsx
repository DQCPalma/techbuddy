'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { normalizeText, useSim } from '../sim-context';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { BrowserWindow } from '../ui/browser-window';
import { HIGHLIGHT } from '../ui/highlight';
import type { SurfaceProps } from '@/lib/sim/types';
import { Heart, MessageCircle, Send, Bookmark, Home, Search, PlusSquare, User, X, Image as ImageIcon } from 'lucide-react';

interface Photo { id: string; author: string; gradient: string; caption: string; likes: number; }

const DEFAULT_PHOTOS: Photo[] = [
  { id: 'f1', author: 'neta_sofia', gradient: 'from-rose-400 to-orange-300', caption: 'Passeio no jardim com a avó ❤️', likes: 48 },
  { id: 'f2', author: 'viagens_portugal', gradient: 'from-sky-400 to-indigo-400', caption: 'Pôr do sol no Algarve', likes: 210 },
];

export function InstagramSurface({ scenario, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [photos, setPhotos] = useState<Photo[]>(() => JSON.parse(JSON.stringify(data.photos ?? DEFAULT_PHOTOS)));
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [comments, setComments] = useState<Record<string, string[]>>({});
  const [commentOpen, setCommentOpen] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [storyOpen, setStoryOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [posting, setPosting] = useState(false);
  const [caption, setCaption] = useState('');
  const [searchText, setSearchText] = useState('');
  const [photoPicked, setPhotoPicked] = useState(false);

  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const searchResults = searchText.trim()
    ? photos.filter((p) => normalizeText(`${p.author} ${p.caption}`).includes(normalizeText(searchText)))
    : [];

  return (
    <BrowserWindow tabs={[{ title: 'Instagram', icon: <AppLogo app="instagram" alt="" className="size-4" /> }]} url="instagram.com" initials={initials} canGoBack={false}>
      <div className="relative flex min-h-[470px] bg-white text-[#262626]">
        {/* Desktop left sidebar (real instagram.com layout) */}
        <aside className="flex w-14 sm:w-44 shrink-0 flex-col border-r border-slate-200 px-2 py-4 gap-1">
          <div className="flex items-center gap-2 px-2 pb-4">
            <AppLogo app="instagram" alt="" className="size-6 shrink-0" />
            <span className="hidden sm:inline font-semibold text-base tracking-tight">Instagram</span>
          </div>
          <button
            type="button"
            onClick={() => click('nav:home', () => { setSearchOpen(false); setStoryOpen(false); })}
            className={cn('flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm font-medium hover:bg-slate-100', !searchOpen && 'font-bold', hl('nav:home'))}
          >
            <Home className="w-5 h-5 shrink-0" />
            <span className="hidden sm:inline">Início</span>
          </button>
          <button
            type="button"
            onClick={() => click('nav:search', () => setSearchOpen((o) => !o))}
            className={cn('flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm font-medium hover:bg-slate-100', searchOpen && 'font-bold bg-slate-100', hl('nav:search'))}
          >
            <Search className="w-5 h-5 shrink-0" />
            <span className="hidden sm:inline">Pesquisar</span>
          </button>
          <button
            type="button"
            onClick={() => click('nav:add', () => { setPosting(true); setPhotoPicked(false); setCaption(''); setSearchOpen(false); })}
            className={cn('flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm font-medium hover:bg-slate-100', hl('nav:add'))}
          >
            <PlusSquare className="w-5 h-5 shrink-0" />
            <span className="hidden sm:inline">Criar</span>
          </button>
          <button
            type="button"
            onClick={() => click('nav:profile', () => setSearchOpen(false))}
            className={cn('flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm font-medium hover:bg-slate-100', hl('nav:profile'))}
          >
            <User className="w-5 h-5 shrink-0" />
            <span className="hidden sm:inline">Perfil</span>
          </button>
        </aside>

        {/* Search slide-out drawer */}
        {searchOpen && (
          <div className="w-56 shrink-0 border-r border-slate-200 bg-white p-3 space-y-3">
            <h3 className="text-base font-bold">Pesquisar</h3>
            <div className={cn('flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100', hl('search'))}>
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                autoFocus
                aria-label="Pesquisar"
                value={searchText}
                onChange={(e) => { setSearchText(e.target.value); sim.attempt('search', 'type', e.target.value); }}
                placeholder="Pesquisar"
                className="flex-1 min-w-0 bg-transparent text-sm outline-none"
              />
            </div>
            <div className="space-y-1.5">
              {searchResults.map((p) => (
                <div key={p.id} className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-slate-50">
                  <span className={cn('size-8 rounded-full bg-gradient-to-br shrink-0', p.gradient)} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate">{p.author}</p>
                    <p className="text-[11px] text-slate-500 truncate">{p.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Main column */}
        <div className="flex-1 overflow-y-auto max-h-[500px] px-4 py-3">
          {/* Stories */}
          <div className="max-w-sm mx-auto flex gap-3 pb-3 mb-3 border-b border-slate-200 overflow-x-auto">
            <button type="button" onClick={() => click('story:s1', () => setStoryOpen(true))} className={cn('flex flex-col items-center gap-1', hl('story:s1'))}>
              <span className="w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500">
                <span className="block w-full h-full rounded-full bg-gradient-to-br from-rose-300 to-orange-200 border-2 border-white" />
              </span>
              <span className="text-[11px] truncate max-w-[60px]">neta_sofia</span>
            </button>
            <div className="flex flex-col items-center gap-1 opacity-70">
              <span className="w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 to-pink-500">
                <span className="block w-full h-full rounded-full bg-sky-200 border-2 border-white" />
              </span>
              <span className="text-[11px]">jose_m</span>
            </div>
          </div>

          {/* Feed */}
          <div className="max-w-sm mx-auto space-y-4">
            {photos.map((p) => (
              <div key={p.id} className="border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2 py-2">
                  <span className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-orange-300" />
                  <span className="text-sm font-semibold">{p.author}</span>
                </div>
                <div
                  onDoubleClick={() => { if (sim.attempt('photo:' + p.id, 'dblclick')) setLiked((l) => ({ ...l, [p.id]: true })); }}
                  className={cn('aspect-[4/3] rounded-md bg-gradient-to-br flex items-center justify-center cursor-pointer select-none', p.gradient, hl('photo:' + p.id))}
                >
                  {liked[p.id] && <Heart className="w-16 h-16 text-white/90 fill-white/90 drop-shadow" />}
                </div>
                <div className="flex items-center gap-4 py-2">
                  <button type="button" aria-label="Gostar" onClick={() => click('like:' + p.id, () => setLiked((l) => ({ ...l, [p.id]: !l[p.id] })))} className={cn('p-0.5', liked[p.id] && 'text-red-500', hl('like:' + p.id))}>
                    <Heart className={cn('w-6 h-6', liked[p.id] && 'fill-red-500')} />
                  </button>
                  <button type="button" aria-label="Comentar" onClick={() => click('comment:' + p.id, () => setCommentOpen((c) => c === p.id ? null : p.id))} className={cn('p-0.5', hl('comment:' + p.id))}>
                    <MessageCircle className="w-6 h-6" />
                  </button>
                  <button type="button" aria-label="Partilhar" onClick={() => click('share:' + p.id, () => {})} className={cn('p-0.5', hl('share:' + p.id))}>
                    <Send className="w-6 h-6" />
                  </button>
                  <button type="button" aria-label="Guardar" onClick={() => click('save:' + p.id, () => setSaved((s) => ({ ...s, [p.id]: !s[p.id] })))} className={cn('p-0.5 ml-auto', saved[p.id] && 'text-slate-900', hl('save:' + p.id))}>
                    <Bookmark className={cn('w-6 h-6', saved[p.id] && 'fill-current')} />
                  </button>
                </div>
                <p className="text-sm font-semibold">{p.likes + (liked[p.id] ? 1 : 0)} gostos</p>
                <p className="text-sm"><span className="font-semibold">{p.author}</span> {p.caption}</p>
                {(comments[p.id] ?? []).map((c, i) => (
                  <p key={i} className="text-xs mt-1"><span className="font-semibold">o_meu_perfil</span> {c}</p>
                ))}
                {commentOpen === p.id && (
                  <div className="flex items-center gap-2 mt-2">
                    <input
                      aria-label="Adiciona um comentário"
                      value={commentText}
                      onChange={(e) => { setCommentText(e.target.value); sim.attempt('field:comment', 'type', e.target.value); }}
                      placeholder="Adiciona um comentário..."
                      className={cn('flex-1 px-3 py-1.5 rounded-full bg-slate-100 text-sm outline-none', hl('field:comment'))}
                    />
                    <button
                      type="button"
                      onClick={() => click('btn:sendcomment', () => {
                        if (commentText.trim()) {
                          setComments((cm) => ({ ...cm, [p.id]: [...(cm[p.id] ?? []), commentText.trim()] }));
                          setCommentText('');
                        }
                      })}
                      className={cn('text-sm font-semibold text-[#0095F6] hover:text-sky-700', hl('btn:sendcomment'))}
                    >
                      Publicar
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Story viewer */}
        {storyOpen && (
          <div className="absolute inset-0 z-40 bg-black/90 flex items-center justify-center p-4">
            <button
              type="button"
              aria-label="Fechar história"
              onClick={() => click('btn:closestory', () => setStoryOpen(false))}
              className={cn('absolute top-3 right-3 p-1.5 rounded-full text-white hover:bg-white/15', hl('btn:closestory'))}
            >
              <X className="w-6 h-6" />
            </button>
            <div className="w-64 h-full max-h-[420px] rounded-xl bg-gradient-to-br from-rose-400 to-orange-300 flex flex-col justify-between p-4">
              <div className="flex items-center gap-2 text-white text-xs font-semibold">
                <span className="size-7 rounded-full bg-white/30" /> neta_sofia
              </div>
              <p className="text-white font-semibold text-center text-lg">História da neta_sofia 🌸</p>
              <span />
            </div>
          </div>
        )}

        {/* Real desktop "Criar nova publicação" modal */}
        {posting && (
          <div className="absolute inset-0 z-40 bg-black/60 flex items-center justify-center p-4">
            <section role="dialog" aria-label="Criar nova publicação" className="w-full max-w-sm rounded-xl bg-white shadow-2xl overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200">
                <button type="button" aria-label="Fechar" onClick={() => setPosting(false)} className="p-1 rounded hover:bg-slate-100"><X className="w-5 h-5" /></button>
                <span className="font-semibold text-sm">Criar nova publicação</span>
                <span className="w-5" />
              </div>
              <div className="p-5 flex flex-col gap-3">
                {!photoPicked ? (
                  <div className="py-8 flex flex-col items-center justify-center gap-3 text-center">
                    <ImageIcon className="w-12 h-12 text-slate-400" />
                    <p className="text-sm text-slate-600">Arrasta fotos e vídeos para aqui</p>
                    <button type="button" onClick={() => click('btn:selectphoto', () => setPhotoPicked(true))} className={cn('px-4 py-2 rounded-lg bg-[#0095F6] hover:bg-sky-600 text-white text-sm font-semibold', hl('btn:selectphoto'))}>
                      Selecionar do computador
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="aspect-[4/3] rounded-lg bg-gradient-to-br from-emerald-300 to-sky-300" />
                    <input
                      aria-label="Legenda"
                      value={caption}
                      onChange={(e) => { setCaption(e.target.value); sim.attempt('field:caption', 'type', e.target.value); }}
                      placeholder="Escreve uma legenda..."
                      className={cn('px-3 py-2 rounded-lg border border-slate-200 text-sm outline-none', hl('field:caption'))}
                    />
                    <button
                      type="button"
                      onClick={() => click('btn:sharepost', () => {
                        setPhotos((p) => [{ id: 'mine_' + Math.random().toString(36).slice(2, 6), author: 'o_meu_perfil', gradient: 'from-emerald-300 to-sky-300', caption: caption || '', likes: 0 }, ...p]);
                        setPosting(false);
                      })}
                      className={cn('px-4 py-2 rounded-lg bg-[#0095F6] hover:bg-sky-600 text-white text-sm font-semibold', hl('btn:sharepost'))}
                    >
                      Partilhar
                    </button>
                  </>
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </BrowserWindow>
  );
}
