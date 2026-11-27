'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import { Heart, MessageCircle, Send, Bookmark, Home, Search, PlusSquare, User, X } from 'lucide-react';

interface Photo { id: string; author: string; gradient: string; caption: string; likes: number; }

const DEFAULT_PHOTOS: Photo[] = [
  { id: 'f1', author: 'neta_sofia', gradient: 'from-rose-400 to-orange-300', caption: 'Passeio no jardim com a avó ❤️', likes: 48 },
  { id: 'f2', author: 'viagens_portugal', gradient: 'from-sky-400 to-indigo-400', caption: 'Pôr do sol no Algarve', likes: 210 },
];

export function InstagramSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [photos, setPhotos] = useState<Photo[]>(() => JSON.parse(JSON.stringify(data.photos ?? DEFAULT_PHOTOS)));
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState<Record<string, boolean>>({});
  const [commentOpen, setCommentOpen] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [storyOpen, setStoryOpen] = useState(false);
  const [posting, setPosting] = useState(false);
  const [caption, setCaption] = useState('');
  const [searchText, setSearchText] = useState('');
  const [photoPicked, setPhotoPicked] = useState(false);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  return (
    <SimChrome appName="Instagram" icon={<span className="text-pink-500">📷</span>} fullName={fullName} initials={initials}>
      <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 min-h-[460px] relative">
        {/* Top bar */}
        <div className="flex items-center gap-3 px-4 py-2.5 border-b border-slate-200 dark:border-slate-700">
          <span className="font-[cursive] text-xl font-semibold bg-gradient-to-r from-pink-500 to-orange-400 bg-clip-text text-transparent">Instagram</span>
          <div className={cn('flex-1 max-w-[180px] flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 ml-auto', act('search') && ring)}>
            <Search className="w-4 h-4 text-slate-400" />
            <input value={searchText} onChange={(e) => { setSearchText(e.target.value); sim.attempt('search', 'type', e.target.value); }} placeholder="Pesquisar" className="flex-1 bg-transparent text-sm outline-none" />
          </div>
        </div>

        {/* Stories */}
        <div className="flex gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-700 overflow-x-auto">
          <button onClick={() => click('story:s1', () => setStoryOpen(true))} className={cn('flex flex-col items-center gap-1', act('story:s1') && ring)}>
            <span className="w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500"><span className="block w-full h-full rounded-full bg-gradient-to-br from-rose-300 to-orange-200" /></span>
            <span className="text-[11px] truncate max-w-[56px]">neta_sofia</span>
          </button>
          <div className="flex flex-col items-center gap-1 opacity-60"><span className="w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-yellow-400 to-pink-500"><span className="block w-full h-full rounded-full bg-sky-200" /></span><span className="text-[11px]">jose_m</span></div>
        </div>

        {/* Feed */}
        <div className="max-w-sm mx-auto">
          {photos.map((p) => (
            <div key={p.id} className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center gap-2 px-3 py-2"><span className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-orange-300" /><span className="text-sm font-semibold">{p.author}</span></div>
              <div onDoubleClick={() => { if (sim.attempt('photo:' + p.id, 'dblclick')) setLiked((l) => ({ ...l, [p.id]: true })); }} className={cn('aspect-square bg-gradient-to-br flex items-center justify-center cursor-pointer', p.gradient, act('photo:' + p.id) && ring)}>
                {liked[p.id] && <Heart className="w-16 h-16 text-white/90 fill-white/90 drop-shadow animate-sim-pulse" />}
              </div>
              <div className="flex items-center gap-4 px-3 py-2">
                <button onClick={() => click('like:' + p.id, () => setLiked((l) => ({ ...l, [p.id]: !l[p.id] })))} className={cn('p-0.5', liked[p.id] && 'text-red-500', act('like:' + p.id) && ring)}><Heart className={cn('w-6 h-6', liked[p.id] && 'fill-red-500')} /></button>
                <button onClick={() => click('comment:' + p.id, () => setCommentOpen((c) => c === p.id ? null : p.id))} className={cn('p-0.5', act('comment:' + p.id) && ring)}><MessageCircle className="w-6 h-6" /></button>
                <button onClick={() => click('share:' + p.id, () => {})} className={cn('p-0.5', act('share:' + p.id) && ring)}><Send className="w-6 h-6" /></button>
                <button onClick={() => click('save:' + p.id, () => setSaved((s) => ({ ...s, [p.id]: !s[p.id] })))} className={cn('p-0.5 ml-auto', saved[p.id] && 'text-slate-900 dark:text-white', act('save:' + p.id) && ring)}><Bookmark className={cn('w-6 h-6', saved[p.id] && 'fill-current')} /></button>
              </div>
              <p className="px-3 text-sm font-semibold">{p.likes + (liked[p.id] ? 1 : 0)} gostos</p>
              <p className="px-3 text-sm"><span className="font-semibold">{p.author}</span> {p.caption}</p>
              {commentOpen === p.id && (
                <div className="flex items-center gap-2 px-3 mt-2">
                  <input value={commentText} onChange={(e) => { setCommentText(e.target.value); sim.attempt('field:comment', 'type', e.target.value); }} placeholder="Adiciona um comentário..." className={cn('flex-1 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-sm outline-none', act('field:comment') && ring)} />
                  <button onClick={() => click('btn:sendcomment', () => setCommentText(''))} className={cn('text-sm font-semibold text-sky-500', act('btn:sendcomment') && ring)}>Publicar</button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom nav */}
        <div className="sticky bottom-0 flex items-center justify-around px-6 py-2.5 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
          <button onClick={() => click('nav:home', () => {})} className={cn('p-1', act('nav:home') && ring)}><Home className="w-6 h-6" /></button>
          <button onClick={() => click('nav:search', () => {})} className={cn('p-1', act('nav:search') && ring)}><Search className="w-6 h-6" /></button>
          <button onClick={() => click('nav:add', () => { setPosting(true); setPhotoPicked(false); setCaption(''); })} className={cn('p-1', act('nav:add') && ring)}><PlusSquare className="w-6 h-6" /></button>
          <button onClick={() => click('nav:profile', () => {})} className={cn('p-1', act('nav:profile') && ring)}><User className="w-6 h-6" /></button>
        </div>

        {/* Story viewer */}
        {storyOpen && (
          <div className="absolute inset-0 z-40 bg-black flex items-center justify-center">
            <button onClick={() => setStoryOpen(false)} className="absolute top-3 right-3 text-white"><X className="w-6 h-6" /></button>
            <div className="w-full h-full bg-gradient-to-br from-rose-400 to-orange-300 flex items-center justify-center"><p className="text-white font-semibold text-lg">Story da neta_sofia 🌸</p></div>
          </div>
        )}

        {/* New post flow */}
        {posting && (
          <div className="absolute inset-0 z-40 bg-white dark:bg-slate-900 flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-700"><button onClick={() => setPosting(false)}><X className="w-5 h-5" /></button><span className="font-semibold text-sm">Nova publicação</span><span className="w-5" /></div>
            <div className="flex-1 p-4 flex flex-col gap-3">
              {!photoPicked ? (
                <button onClick={() => click('btn:selectphoto', () => setPhotoPicked(true))} className={cn('flex-1 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-600 flex flex-col items-center justify-center gap-2 text-slate-400', act('btn:selectphoto') && ring)}><PlusSquare className="w-10 h-10" /><span className="text-sm">Escolher uma foto</span></button>
              ) : (
                <>
                  <div className="aspect-square rounded-xl bg-gradient-to-br from-emerald-300 to-sky-300" />
                  <input value={caption} onChange={(e) => { setCaption(e.target.value); sim.attempt('field:caption', 'type', e.target.value); }} placeholder="Escreve uma legenda..." className={cn('px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-sm outline-none', act('field:caption') && ring)} />
                  <button onClick={() => click('btn:sharepost', () => { setPhotos((p) => [{ id: 'mine_' + Math.random().toString(36).slice(2, 6), author: 'o_meu_perfil', gradient: 'from-emerald-300 to-sky-300', caption: caption || '', likes: 0 }, ...p]); setPosting(false); })} className={cn('px-4 py-2.5 rounded-lg bg-sky-500 text-white text-sm font-semibold', act('btn:sharepost') && ring)}>Partilhar</button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </SimChrome>
  );
}
