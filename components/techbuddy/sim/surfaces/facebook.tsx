'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { normalizeText, useSim } from '../sim-context';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { BrowserWindow } from '../ui/browser-window';
import { HIGHLIGHT } from '../ui/highlight';
import type { SurfaceProps } from '@/lib/sim/types';
import { ThumbsUp, MessageCircle, Share2, Home, Users, Bell, Search, Send, X } from 'lucide-react';

interface Post { id: string; author: string; time: string; text: string; likes: number; }

const DEFAULT_POSTS: Post[] = [
  { id: 'p1', author: 'Maria Fernanda', time: 'há 2 horas', text: 'Que bom dia passámos no parque com os netos! ☀️', likes: 12 },
  { id: 'p2', author: 'Rancho Folclórico da Aldeia', time: 'ontem', text: 'Este sábado há festa na aldeia. Apareçam todos!', likes: 34 },
];

export function FacebookSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [posts] = useState<Post[]>(() => JSON.parse(JSON.stringify(data.posts ?? DEFAULT_POSTS)));
  const [view, setView] = useState<'home' | 'friends'>('home');
  const [notifOpen, setNotifOpen] = useState(false);
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [comments, setComments] = useState<Record<string, string[]>>({});
  const [commentOpen, setCommentOpen] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [shareOpen, setShareOpen] = useState<string | null>(null);
  const [sharedIds, setSharedIds] = useState<Record<string, boolean>>({});
  const [feed, setFeed] = useState<Post[]>([]);
  const [composerOpen, setComposerOpen] = useState(false);
  const [composeText, setComposeText] = useState('');
  const [searchText, setSearchText] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [friendReq, setFriendReq] = useState(!!data.friendRequest);

  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const allPosts = [...feed, ...posts].filter((p) =>
    !submittedSearch || normalizeText(`${p.author} ${p.text}`).includes(normalizeText(submittedSearch)),
  );
  const firstName = fullName ? fullName.split(' ')[0] : '';

  const submitComment = (postId: string) => {
    if (!commentText.trim()) return;
    setComments((cm) => ({ ...cm, [postId]: [...(cm[postId] ?? []), commentText.trim()] }));
    setCommentText('');
  };

  return (
    <BrowserWindow tabs={[{ title: 'Facebook', icon: <AppLogo app="facebook" alt="" className="size-4" /> }]} url="facebook.com" initials={initials} canGoBack={false}>
      <div className="relative bg-[#F0F2F5] text-[#050505] min-h-[450px]">
        {/* Top bar */}
        <div className="flex items-center gap-3 px-4 py-1.5 bg-white border-b border-slate-200 shadow-xs">
          <AppLogo app="facebook" alt="" className="size-8 shrink-0" />
          <div className={cn('flex-1 max-w-[220px] flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F0F2F5]', hl('search'))}>
            <Search className="w-4 h-4 text-slate-500 shrink-0" />
            <input
              aria-label="Pesquisar no Facebook"
              value={searchText}
              onChange={(e) => { setSearchText(e.target.value); sim.attempt('search', 'type', e.target.value); }}
              onKeyDown={(e) => { if (e.key === 'Enter' && sim.attempt('search', 'key', 'Enter')) { setSubmittedSearch(searchText); setView('home'); } }}
              placeholder="Pesquisar no Facebook"
              className="flex-1 min-w-0 bg-transparent text-sm outline-none"
            />
          </div>
          <div className="flex items-center gap-1 mx-auto">
            <button
              type="button"
              aria-label="Início"
              title="Início"
              onClick={() => click('nav:home', () => { setView('home'); setNotifOpen(false); setSubmittedSearch(''); setSearchText(''); })}
              className={cn('px-5 py-2 rounded-lg hover:bg-slate-100 border-b-2', view === 'home' ? 'border-[#0866FF] text-[#0866FF]' : 'border-transparent text-slate-600', hl('nav:home'))}
            >
              <Home className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Amigos"
              title="Amigos"
              onClick={() => click('nav:friends', () => { setView('friends'); setNotifOpen(false); })}
              className={cn('relative px-5 py-2 rounded-lg hover:bg-slate-100 border-b-2', view === 'friends' ? 'border-[#0866FF] text-[#0866FF]' : 'border-transparent text-slate-600', hl('nav:friends'))}
            >
              <Users className="w-5 h-5" />
              {friendReq && <span className="absolute top-1.5 right-3.5 size-2 rounded-full bg-red-500" />}
            </button>
          </div>
          <div className="relative flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Notificações"
              title="Notificações"
              aria-expanded={notifOpen}
              onClick={() => click('nav:notifications', () => setNotifOpen((o) => !o))}
              className={cn('p-2 rounded-full bg-[#E4E6EB] hover:bg-slate-300 text-[#050505]', notifOpen && 'bg-blue-100 text-[#0866FF]', hl('nav:notifications'))}
            >
              <Bell className="w-4 h-4" />
            </button>
            {notifOpen && (
              <div className="absolute right-0 top-full mt-2 z-30 w-72 rounded-xl bg-white border border-slate-200 shadow-xl p-3 space-y-2">
                <p className="text-sm font-bold">Notificações</p>
                <div className="rounded-lg bg-blue-50/70 p-2 text-xs">
                  <span className="font-semibold">Maria Fernanda</span> publicou uma foto nova.
                  <span className="block text-[11px] text-slate-500 mt-0.5">há 2 horas</span>
                </div>
                <div className="rounded-lg p-2 text-xs hover:bg-slate-50">
                  <span className="font-semibold">Rancho Folclórico da Aldeia</span> partilhou um evento para sábado.
                  <span className="block text-[11px] text-slate-500 mt-0.5">ontem</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {view === 'friends' ? (
          <div className="max-w-md mx-auto p-4 space-y-3">
            <h3 className="text-base font-bold">Pedidos de amizade</h3>
            {friendReq ? (
              <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-xs">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-slate-200 flex items-center justify-center text-sm font-bold text-slate-700">JC</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">João Carvalho</p>
                    <p className="text-xs text-slate-500">3 amigos em comum</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <button type="button" onClick={() => click('btn:acceptfriend', () => setFriendReq(false))} className={cn('flex-1 px-3 py-1.5 rounded-md bg-[#0866FF] hover:bg-blue-700 text-white text-sm font-semibold', hl('btn:acceptfriend'))}>Confirmar</button>
                  <button type="button" onClick={() => click('btn:declinefriend', () => setFriendReq(false))} className={cn('flex-1 px-3 py-1.5 rounded-md bg-[#E4E6EB] hover:bg-slate-300 text-sm font-semibold', hl('btn:declinefriend'))}>Eliminar</button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-500 bg-white rounded-xl border border-slate-200 p-4">Não tens pedidos de amizade pendentes.</p>
            )}
          </div>
        ) : (
          <div className="max-w-md mx-auto p-4 space-y-3">
            {/* Composer trigger (real Facebook opens a modal) */}
            <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-xs">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white text-xs font-bold flex items-center justify-center shrink-0">{initials || '🙂'}</span>
                <button
                  type="button"
                  onClick={() => click('btn:openpost', () => setComposerOpen(true))}
                  className={cn('flex-1 text-left px-3.5 py-2 rounded-full bg-[#F0F2F5] hover:bg-[#E4E6EB] text-sm text-slate-600', hl('btn:openpost'))}
                >
                  {firstName ? `Em que estás a pensar, ${firstName}?` : 'Em que estás a pensar?'}
                </button>
              </div>
            </div>

            {submittedSearch && (
              <p className="text-xs text-slate-600 px-1">Resultados da pesquisa por «{submittedSearch}»:</p>
            )}

            {/* Posts */}
            {allPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl border border-slate-200 shadow-xs">
                <div className="p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-9 h-9 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center text-xs font-bold">{post.author[0]}</span>
                    <div>
                      <p className="text-sm font-semibold">{post.author}</p>
                      <p className="text-[11px] text-slate-500">{post.time}</p>
                    </div>
                  </div>
                  <p className="text-sm">{post.text}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500 mt-2">
                    <span>👍 {post.likes + (liked[post.id] ? 1 : 0)} gostos</span>
                    {sharedIds[post.id] && <span>Partilhada no teu feed</span>}
                  </div>
                </div>
                <div className="relative flex border-t border-slate-200 mx-3">
                  <button type="button" onClick={() => click('like:' + post.id, () => setLiked((l) => ({ ...l, [post.id]: !l[post.id] })))} className={cn('flex-1 py-2 flex items-center justify-center gap-1.5 text-sm font-medium rounded-md hover:bg-slate-100', liked[post.id] ? 'text-[#0866FF]' : 'text-slate-600', hl('like:' + post.id))}>
                    <ThumbsUp className={cn('w-4 h-4', liked[post.id] && 'fill-[#0866FF]')} /> Gosto
                  </button>
                  <button type="button" onClick={() => click('comment:' + post.id, () => setCommentOpen((c) => c === post.id ? null : post.id))} className={cn('flex-1 py-2 flex items-center justify-center gap-1.5 text-sm font-medium text-slate-600 rounded-md hover:bg-slate-100', hl('comment:' + post.id))}>
                    <MessageCircle className="w-4 h-4" /> Comentar
                  </button>
                  <button type="button" onClick={() => click('share:' + post.id, () => setShareOpen((s) => s === post.id ? null : post.id))} className={cn('flex-1 py-2 flex items-center justify-center gap-1.5 text-sm font-medium text-slate-600 rounded-md hover:bg-slate-100', hl('share:' + post.id))}>
                    <Share2 className="w-4 h-4" /> Partilhar
                  </button>
                  {shareOpen === post.id && (
                    <div className="absolute right-0 bottom-full mb-1 z-30 w-56 rounded-xl bg-white border border-slate-200 shadow-xl p-1.5">
                      <button
                        type="button"
                        onClick={() => click('btn:sharenow', () => { setSharedIds((s) => ({ ...s, [post.id]: true })); setShareOpen(null); })}
                        className={cn('w-full text-left px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-100', hl('btn:sharenow'))}
                      >
                        Partilhar agora (Amigos)
                      </button>
                    </div>
                  )}
                </div>
                {commentOpen === post.id && (
                  <div className="p-3 border-t border-slate-100 space-y-2">
                    {(comments[post.id] ?? []).map((c, i) => (
                      <div key={i} className="flex gap-2">
                        <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-[9px] font-bold flex items-center justify-center shrink-0">{initials}</span>
                        <p className="text-xs bg-[#F0F2F5] rounded-2xl px-3 py-1.5">{c}</p>
                      </div>
                    ))}
                    <div className="flex items-center gap-2">
                      <input
                        aria-label="Escreve um comentário"
                        value={commentText}
                        onChange={(e) => { setCommentText(e.target.value); sim.attempt('field:comment', 'type', e.target.value); }}
                        onKeyDown={(e) => { if (e.key === 'Enter' && commentText.trim() && sim.attempt('btn:sendcomment', 'click')) submitComment(post.id); }}
                        placeholder="Escreve um comentário..."
                        className={cn('flex-1 px-3 py-1.5 rounded-full bg-[#F0F2F5] text-sm outline-none', hl('field:comment'))}
                      />
                      <button type="button" aria-label="Enviar comentário" onClick={() => click('btn:sendcomment', () => submitComment(post.id))} className={cn('p-2 rounded-full bg-[#0866FF] text-white', hl('btn:sendcomment'))}>
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Real Facebook "Criar publicação" modal */}
        {composerOpen && (
          <div className="absolute inset-0 z-40 bg-white/75 flex items-center justify-center p-4">
            <section role="dialog" aria-label="Criar publicação" className="w-full max-w-md rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
                <span className="w-7" />
                <h3 className="text-base font-bold">Criar publicação</h3>
                <button type="button" aria-label="Fechar" onClick={() => setComposerOpen(false)} className="p-1.5 rounded-full bg-[#E4E6EB] hover:bg-slate-300"><X className="w-4 h-4" /></button>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white text-xs font-bold flex items-center justify-center">{initials || '🙂'}</span>
                  <div>
                    <p className="text-sm font-semibold">{fullName || 'Eu'}</p>
                    <span className="text-[11px] bg-[#E4E6EB] rounded px-1.5 py-0.5 font-medium">Amigos</span>
                  </div>
                </div>
                <textarea
                  autoFocus
                  rows={4}
                  value={composeText}
                  onChange={(e) => { setComposeText(e.target.value); sim.attempt('field:post', 'type', e.target.value); }}
                  placeholder={firstName ? `Em que estás a pensar, ${firstName}?` : 'Em que estás a pensar?'}
                  className={cn('w-full resize-none text-base outline-none bg-transparent', hl('field:post'))}
                />
                <button
                  type="button"
                  disabled={!composeText.trim()}
                  onClick={() => click('btn:publish', () => {
                    if (composeText.trim()) {
                      setFeed((f) => [{ id: 'mine_' + Math.random().toString(36).slice(2, 6), author: fullName || 'Eu', time: 'agora mesmo', text: composeText.trim(), likes: 0 }, ...f]);
                      setComposeText('');
                      setComposerOpen(false);
                    }
                  })}
                  className={cn('w-full py-2 rounded-lg bg-[#0866FF] hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white text-sm font-semibold', hl('btn:publish'))}
                >
                  Publicar
                </button>
              </div>
            </section>
          </div>
        )}
      </div>
    </BrowserWindow>
  );
}
