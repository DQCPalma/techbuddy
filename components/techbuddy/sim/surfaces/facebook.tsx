'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import { ThumbsUp, MessageCircle, Share2, Home, Users, Bell, Search, Send } from 'lucide-react';

interface Post { id: string; author: string; time: string; text: string; likes: number; }

const DEFAULT_POSTS: Post[] = [
  { id: 'p1', author: 'Maria Fernanda', time: 'há 2 horas', text: 'Que bom dia passámos no parque com os netos! ☀️', likes: 12 },
  { id: 'p2', author: 'Rancho Folclórico da Aldeia', time: 'ontem', text: 'Este sábado há festa na aldeia. Apareçam todos!', likes: 34 },
];

export function FacebookSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [posts, setPosts] = useState<Post[]>(() => JSON.parse(JSON.stringify(data.posts ?? DEFAULT_POSTS)));
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [comments, setComments] = useState<Record<string, string[]>>({});
  const [commentOpen, setCommentOpen] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [feed, setFeed] = useState<Post[]>([]);
  const [composeText, setComposeText] = useState('');
  const [searchText, setSearchText] = useState('');
  const [friendReq, setFriendReq] = useState(!!data.friendRequest);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const allPosts = [...feed, ...posts];

  return (
    <SimChrome appName="Facebook" icon={<span className="text-blue-600 font-bold">f</span>} fullName={fullName} initials={initials}>
      <div className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 min-h-[440px]">
        {/* Top bar */}
        <div className="flex items-center gap-3 px-4 py-2 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">f</span>
          <div className={cn('flex-1 max-w-xs flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700', act('search') && ring)}>
            <Search className="w-4 h-4 text-slate-400" />
            <input value={searchText} onChange={(e) => { setSearchText(e.target.value); sim.attempt('search', 'type', e.target.value); }} placeholder="Pesquisar no Facebook" className="flex-1 bg-transparent text-sm outline-none" />
          </div>
          <div className="flex items-center gap-1 ml-auto">
            <button onClick={() => click('nav:home', () => {})} className={cn('p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700', act('nav:home') && ring)}><Home className="w-5 h-5" /></button>
            <button onClick={() => click('nav:friends', () => {})} className={cn('p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700', act('nav:friends') && ring)}><Users className="w-5 h-5" /></button>
            <button onClick={() => click('nav:notifications', () => {})} className={cn('p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700', act('nav:notifications') && ring)}><Bell className="w-5 h-5" /></button>
          </div>
        </div>

        <div className="max-w-md mx-auto p-4 space-y-3">
          {/* Composer */}
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white text-xs font-bold flex items-center justify-center">{initials || '🙂'}</span>
              <input value={composeText} onChange={(e) => { setComposeText(e.target.value); sim.attempt('field:post', 'type', e.target.value); }} placeholder={`Em que estás a pensar, ${fullName ? fullName.split(' ')[0] : ''}?`} className={cn('flex-1 px-3 py-2 rounded-full bg-slate-100 dark:bg-slate-700 text-sm outline-none', act('field:post') && ring)} />
            </div>
            <div className="flex justify-end mt-2">
              <button onClick={() => click('btn:publish', () => { if (composeText.trim()) { setFeed((f) => [{ id: 'mine_' + Math.random().toString(36).slice(2, 6), author: fullName || 'Eu', time: 'agora mesmo', text: composeText, likes: 0 }, ...f]); setComposeText(''); } })} className={cn('px-4 py-1.5 rounded-md bg-blue-600 text-white text-sm font-medium', act('btn:publish') && ring)}>Publicar</button>
            </div>
          </div>

          {/* Friend request */}
          {friendReq && (
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-3">
              <p className="text-sm font-medium mb-2">Pedido de amizade</p>
              <div className="flex items-center gap-2">
                <span className="w-10 h-10 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center text-sm font-bold">JC</span>
                <div className="flex-1"><p className="text-sm font-semibold">João Carvalho</p><p className="text-xs text-slate-400">3 amigos em comum</p></div>
              </div>
              <div className="flex gap-2 mt-2">
                <button onClick={() => click('btn:acceptfriend', () => setFriendReq(false))} className={cn('flex-1 px-3 py-1.5 rounded-md bg-blue-600 text-white text-sm font-medium', act('btn:acceptfriend') && ring)}>Aceitar</button>
                <button onClick={() => click('btn:declinefriend', () => setFriendReq(false))} className={cn('flex-1 px-3 py-1.5 rounded-md bg-slate-200 dark:bg-slate-700 text-sm font-medium', act('btn:declinefriend') && ring)}>Recusar</button>
              </div>
            </div>
          )}

          {/* Posts */}
          {allPosts.map((post) => (
            <div key={post.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="p-3">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-9 h-9 rounded-full bg-slate-300 dark:bg-slate-600 flex items-center justify-center text-xs font-bold">{post.author[0]}</span>
                  <div><p className="text-sm font-semibold">{post.author}</p><p className="text-[11px] text-slate-400">{post.time}</p></div>
                </div>
                <p className="text-sm">{post.text}</p>
                <p className="text-xs text-slate-400 mt-2">👍 {post.likes + (liked[post.id] ? 1 : 0)} gostos</p>
              </div>
              <div className="flex border-t border-slate-100 dark:border-slate-700">
                <button onClick={() => click('like:' + post.id, () => setLiked((l) => ({ ...l, [post.id]: !l[post.id] })))} className={cn('flex-1 py-2 flex items-center justify-center gap-1.5 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50', liked[post.id] && 'text-blue-600', act('like:' + post.id) && ring)}><ThumbsUp className={cn('w-4 h-4', liked[post.id] && 'fill-blue-600')} /> Gosto</button>
                <button onClick={() => click('comment:' + post.id, () => setCommentOpen((c) => c === post.id ? null : post.id))} className={cn('flex-1 py-2 flex items-center justify-center gap-1.5 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50', act('comment:' + post.id) && ring)}><MessageCircle className="w-4 h-4" /> Comentar</button>
                <button onClick={() => click('share:' + post.id, () => {})} className={cn('flex-1 py-2 flex items-center justify-center gap-1.5 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50', act('share:' + post.id) && ring)}><Share2 className="w-4 h-4" /> Partilhar</button>
              </div>
              {commentOpen === post.id && (
                <div className="p-3 border-t border-slate-100 dark:border-slate-700 space-y-2">
                  {(comments[post.id] ?? []).map((c, i) => (
                    <div key={i} className="flex gap-2"><span className="w-6 h-6 rounded-full bg-orange-500 text-white text-[9px] font-bold flex items-center justify-center shrink-0">{initials}</span><p className="text-xs bg-slate-100 dark:bg-slate-700 rounded-2xl px-3 py-1.5">{c}</p></div>
                  ))}
                  <div className="flex items-center gap-2">
                    <input value={commentText} onChange={(e) => { setCommentText(e.target.value); sim.attempt('field:comment', 'type', e.target.value); }} placeholder="Escreve um comentário..." className={cn('flex-1 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-sm outline-none', act('field:comment') && ring)} />
                    <button onClick={() => click('btn:sendcomment', () => { if (commentText.trim()) { setComments((cm) => ({ ...cm, [post.id]: [...(cm[post.id] ?? []), commentText] })); setCommentText(''); } })} className={cn('p-2 rounded-full bg-blue-600 text-white', act('btn:sendcomment') && ring)}><Send className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </SimChrome>
  );
}
