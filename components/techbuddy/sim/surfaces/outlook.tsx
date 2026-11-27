'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import {
  Mail, Calendar as CalIcon, Search, Plus, Inbox, Send, FileText, Trash2,
  Reply, Forward, FolderPlus, FolderInput, Flag, Star, X, CornerUpLeft, Folder,
} from 'lucide-react';

interface Email {
  id: string; from: string; fromEmail: string; subject: string;
  preview: string; body: string; folder: string; unread: boolean; flagged: boolean;
}
interface CFolder { id: string; name: string; }

const SYS_FOLDERS = [
  { id: 'inbox', name: 'Caixa de entrada', icon: Inbox },
  { id: 'sent', name: 'Enviados', icon: Send },
  { id: 'drafts', name: 'Rascunhos', icon: FileText },
  { id: 'trash', name: 'Lixo', icon: Trash2 },
];

const DEFAULT_EMAILS: Email[] = [
  { id: 'e1', from: 'Banco Millennium', fromEmail: 'info@millennium.pt', subject: 'Extrato mensal disponível', preview: 'O seu extrato de novembro já está disponível no homebanking...', body: 'Caro cliente,\n\nInformamos que o seu extrato bancário de novembro já se encontra disponível na sua área de homebanking.\n\nCom os melhores cumprimentos,\nBanco Millennium', folder: 'inbox', unread: true, flagged: false },
  { id: 'e2', from: 'Maria Fernanda', fromEmail: 'fernanda.sousa@gmail.com', subject: 'Almoço de domingo', preview: 'Olá! Vai haver almoço de família no domingo. Confirmas?...', body: 'Olá!\n\nVai haver almoço de família no próximo domingo, dia 7, às 13h, lá em casa. Confirmas presença?\n\nBeijinhos,\nFernanda', folder: 'inbox', unread: true, flagged: false },
  { id: 'e3', from: 'Farmácia Central', fromEmail: 'geral@farmaciacentral.pt', subject: 'Encomenda pronta a levantar', preview: 'A sua encomenda de medicamentos está pronta...', body: 'Boa tarde,\n\nA sua encomenda de medicamentos já está pronta para levantamento na farmácia, de segunda a sábado.\n\nObrigado.', folder: 'inbox', unread: false, flagged: false },
  { id: 'e4', from: 'Netflix', fromEmail: 'info@netflix.com', subject: 'Novidades esta semana', preview: 'Veja as novas séries e filmes que chegaram...', body: 'Olá,\n\nEsta semana chegaram novas séries e filmes. Não perca as novidades!\n\nEquipa Netflix', folder: 'inbox', unread: false, flagged: false },
];

export function OutlookSurface({ scenario, fullName, initials, email }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [emails, setEmails] = useState<Email[]>(() => JSON.parse(JSON.stringify(data.emails ?? DEFAULT_EMAILS)));
  const [folders, setFolders] = useState<CFolder[]>(() => JSON.parse(JSON.stringify(data.folders ?? [])));
  const [view, setView] = useState<'mail' | 'calendar'>(data.startView ?? 'mail');
  const [folder, setFolder] = useState<string>('inbox');
  const [openId, setOpenId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const [compose, setCompose] = useState<{ open: boolean; to: string; subject: string; body: string }>({ open: false, to: '', subject: '', body: '' });
  const [newFolder, setNewFolder] = useState<{ active: boolean; name: string }>({ active: false, name: '' });
  const [moveOpen, setMoveOpen] = useState(false);
  const [events, setEvents] = useState<{ title: string; date: string }[]>(() => JSON.parse(JSON.stringify(data.events ?? [])));
  const [eventModal, setEventModal] = useState<{ open: boolean; title: string; date: string }>({ open: false, title: '', date: '' });

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';

  const visibleEmails = emails.filter((e) => e.folder === folder && (search.trim() === '' || (e.subject + e.from + e.preview).toLowerCase().includes(search.toLowerCase())));
  const openEmail = emails.find((e) => e.id === openId) || null;

  const click = (id: string, effect?: () => void) => {
    if (sim.attempt(id, 'click')) effect?.();
  };

  return (
    <SimChrome appName={`Outlook — ${email}`} icon={<span className="text-sky-600">✉</span>} fullName={fullName} initials={initials}>
      <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">
        {/* Ribbon */}
        <div className="flex items-center gap-2 px-3 py-2 bg-sky-700 text-white">
          <button
            onClick={() => click('btn:newmail', () => setCompose({ open: true, to: '', subject: '', body: '' }))}
            className={cn('inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/15 hover:bg-white/25 text-sm font-medium', act('btn:newmail') && ring)}
          >
            <Plus className="w-4 h-4" /> Novo email
          </button>
          <div className="flex-1 relative max-w-xs">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-white/70" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); sim.attempt('search', 'type', e.target.value); }}
              placeholder="Procurar"
              className={cn('w-full pl-8 pr-2 py-1.5 rounded-md bg-white/15 placeholder-white/60 text-sm text-white outline-none', act('search') && ring)}
            />
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => click('nav:mail', () => { setView('mail'); })} className={cn('p-1.5 rounded-md hover:bg-white/15', view === 'mail' && 'bg-white/20', act('nav:mail') && ring)} title="Email"><Mail className="w-4 h-4" /></button>
            <button onClick={() => click('nav:calendar', () => { setView('calendar'); })} className={cn('p-1.5 rounded-md hover:bg-white/15', view === 'calendar' && 'bg-white/20', act('nav:calendar') && ring)} title="Calendário"><CalIcon className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="flex h-[420px]">
          {/* Sidebar */}
          <div className="w-44 shrink-0 border-r border-slate-200 dark:border-slate-700 p-2 overflow-y-auto bg-slate-50 dark:bg-slate-800/50">
            <button
              onClick={() => click('btn:newfolder', () => setNewFolder({ active: true, name: '' }))}
              className={cn('w-full inline-flex items-center gap-2 px-2 py-1.5 mb-2 rounded-md text-xs font-medium text-sky-700 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-900/20', act('btn:newfolder') && ring)}
            >
              <FolderPlus className="w-4 h-4" /> Nova pasta
            </button>
            {SYS_FOLDERS.map((f) => {
              const Icon = f.icon;
              const count = emails.filter((e) => e.folder === f.id && e.unread).length;
              return (
                <button
                  key={f.id}
                  onClick={() => click('folder:' + f.id, () => { setFolder(f.id); setOpenId(null); setMoveOpen(false); })}
                  className={cn('w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm text-left', folder === f.id && view === 'mail' ? 'bg-sky-100 dark:bg-sky-900/40 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-700/50', act('folder:' + f.id) && ring)}
                >
                  <Icon className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                  <span className="truncate flex-1">{f.name}</span>
                  {count > 0 && <span className="text-[10px] bg-sky-600 text-white rounded-full px-1.5">{count}</span>}
                </button>
              );
            })}
            {folders.length > 0 && <div className="mt-2 mb-1 px-2 text-[10px] uppercase tracking-wide text-slate-400">As minhas pastas</div>}
            {folders.map((f) => (
              <button
                key={f.id}
                onClick={() => click('folder:' + f.id, () => { setFolder(f.id); setOpenId(null); setMoveOpen(false); })}
                className={cn('w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm text-left', folder === f.id ? 'bg-sky-100 dark:bg-sky-900/40 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-700/50', act('folder:' + f.id) && ring)}
              >
                <Folder className="w-4 h-4 text-amber-500 shrink-0" /><span className="truncate">{f.name}</span>
              </button>
            ))}
            {newFolder.active && (
              <div className="mt-1 px-1">
                <input
                  autoFocus
                  value={newFolder.name}
                  onChange={(e) => { setNewFolder((p) => ({ ...p, name: e.target.value })); sim.attempt('field:foldername', 'type', e.target.value); }}
                  placeholder="Nome da pasta"
                  className={cn('w-full px-2 py-1.5 rounded-md border border-sky-400 text-sm bg-white dark:bg-slate-900 outline-none', act('field:foldername') && ring)}
                />
                <button
                  onClick={() => click('btn:createfolder', () => {
                    const name = newFolder.name.trim() || 'Nova pasta';
                    const id = 'cf_' + Math.random().toString(36).slice(2, 7);
                    setFolders((p) => [...p, { id, name }]);
                    setNewFolder({ active: false, name: '' });
                  })}
                  className={cn('mt-1 w-full px-2 py-1 rounded-md bg-sky-600 text-white text-xs font-medium', act('btn:createfolder') && ring)}
                >Criar pasta</button>
              </div>
            )}
          </div>

          {/* Main */}
          {view === 'mail' ? (
            <>
              {/* List */}
              <div className="w-64 shrink-0 border-r border-slate-200 dark:border-slate-700 overflow-y-auto">
                {visibleEmails.length === 0 && <div className="p-4 text-xs text-slate-400 text-center">Sem mensagens nesta pasta.</div>}
                {visibleEmails.map((e) => (
                  <button
                    key={e.id}
                    onClick={() => click('email:' + e.id, () => {
                      setOpenId(e.id); setMoveOpen(false);
                      setEmails((prev) => prev.map((x) => x.id === e.id ? { ...x, unread: false } : x));
                    })}
                    className={cn('w-full text-left px-3 py-2.5 border-b border-slate-100 dark:border-slate-800 flex gap-2', openId === e.id ? 'bg-sky-50 dark:bg-sky-900/30' : 'hover:bg-slate-50 dark:hover:bg-slate-800/50', act('email:' + e.id) && ring)}
                  >
                    <span className={cn('w-2 h-2 rounded-full mt-1.5 shrink-0', e.unread ? 'bg-sky-600' : 'bg-transparent')} />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-1">
                        <span className={cn('text-sm truncate', e.unread && 'font-bold')}>{e.from}</span>
                        {e.flagged && <Flag className="w-3 h-3 text-red-500 fill-red-500 shrink-0" />}
                      </span>
                      <span className={cn('block text-xs truncate', e.unread ? 'font-semibold text-slate-700 dark:text-slate-200' : 'text-slate-500')}>{e.subject}</span>
                      <span className="block text-[11px] text-slate-400 truncate">{e.preview}</span>
                    </span>
                  </button>
                ))}
              </div>

              {/* Reading pane */}
              <div className="flex-1 overflow-y-auto relative">
                {!openEmail ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-300 dark:text-slate-600">
                    <Mail className="w-10 h-10 mb-2" />
                    <p className="text-sm">Seleciona uma mensagem para ler</p>
                  </div>
                ) : (
                  <div className="p-4">
                    <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                      <button onClick={() => click('btn:reply', () => setCompose({ open: true, to: openEmail.fromEmail, subject: 'Re: ' + openEmail.subject, body: '' }))} className={cn('inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200', act('btn:reply') && ring)}><Reply className="w-3.5 h-3.5" /> Responder</button>
                      <button onClick={() => click('btn:forward', () => setCompose({ open: true, to: '', subject: 'Enc: ' + openEmail.subject, body: '\n\n--- Mensagem reencaminhada ---\n' + openEmail.body }))} className={cn('inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200', act('btn:forward') && ring)}><Forward className="w-3.5 h-3.5" /> Reencaminhar</button>
                      <div className="relative">
                        <button onClick={() => click('btn:move', () => setMoveOpen((o) => !o))} className={cn('inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200', act('btn:move') && ring)}><FolderInput className="w-3.5 h-3.5" /> Mover</button>
                        {moveOpen && (
                          <div className="absolute left-0 top-full mt-1 z-30 w-44 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl py-1">
                            {[...SYS_FOLDERS.filter((f) => f.id !== 'inbox' && f.id !== folder), ...folders].map((f) => (
                              <button key={f.id} onClick={() => click('moveto:' + f.id, () => {
                                setEmails((prev) => prev.map((x) => x.id === openEmail.id ? { ...x, folder: f.id } : x));
                                setOpenId(null); setMoveOpen(false);
                              })} className={cn('w-full text-left px-3 py-1.5 text-xs hover:bg-slate-100 dark:hover:bg-slate-700', act('moveto:' + f.id) && ring)}>{f.name}</button>
                            ))}
                          </div>
                        )}
                      </div>
                      <button onClick={() => click('btn:flag', () => setEmails((prev) => prev.map((x) => x.id === openEmail.id ? { ...x, flagged: !x.flagged } : x)))} className={cn('inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200', openEmail.flagged && 'text-red-500', act('btn:flag') && ring)}><Flag className="w-3.5 h-3.5" /> Sinalizar</button>
                      <button onClick={() => click('btn:delete', () => {
                        setEmails((prev) => prev.map((x) => x.id === openEmail.id ? { ...x, folder: 'trash' } : x));
                        setOpenId(null);
                      })} className={cn('inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-red-500', act('btn:delete') && ring)}><Trash2 className="w-3.5 h-3.5" /> Eliminar</button>
                    </div>
                    <h3 className="text-lg font-semibold mb-1">{openEmail.subject}</h3>
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                      <span className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold">{openEmail.from[0]}</span>
                      <div><p className="text-sm font-medium">{openEmail.from}</p><p className="text-xs text-slate-400">{openEmail.fromEmail}</p></div>
                    </div>
                    <p className="text-sm whitespace-pre-line leading-relaxed text-slate-700 dark:text-slate-200">{openEmail.body}</p>
                  </div>
                )}
              </div>
            </>
          ) : (
            /* Calendar */
            <div className="flex-1 overflow-y-auto p-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold">Novembro 2026</h3>
                <button onClick={() => click('btn:newevent', () => setEventModal({ open: true, title: '', date: '' }))} className={cn('inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-sky-600 text-white text-sm font-medium', act('btn:newevent') && ring)}><Plus className="w-4 h-4" /> Novo evento</button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center">
                {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d, i) => <div key={i} className="text-[10px] font-semibold text-slate-400 py-1">{d}</div>)}
                {Array.from({ length: 30 }).map((_, i) => {
                  const day = i + 1;
                  const ev = events.find((e) => e.date === String(day));
                  return (
                    <div key={i} className="aspect-square border border-slate-100 dark:border-slate-800 rounded text-[11px] p-1 text-left relative">
                      <span className="text-slate-400">{day}</span>
                      {ev && <div className="mt-0.5 bg-sky-600 text-white rounded px-1 text-[9px] truncate">{ev.title}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Compose modal */}
        {compose.open && (
          <div className="absolute inset-0 z-40 flex items-end sm:items-center justify-center bg-black/30 p-3">
            <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-sky-700 text-white">
                <span className="text-sm font-medium">Nova mensagem</span>
                <button onClick={() => setCompose((c) => ({ ...c, open: false }))} className="p-1 hover:bg-white/15 rounded"><X className="w-4 h-4" /></button>
              </div>
              <div className="p-4 space-y-2">
                <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-xs text-slate-400 w-14">Para</span>
                  <input value={compose.to} onChange={(e) => { setCompose((c) => ({ ...c, to: e.target.value })); sim.attempt('field:to', 'type', e.target.value); }} className={cn('flex-1 text-sm outline-none bg-transparent', act('field:to') && ring)} placeholder="destinatario@email.pt" />
                </div>
                <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-xs text-slate-400 w-14">Assunto</span>
                  <input value={compose.subject} onChange={(e) => { setCompose((c) => ({ ...c, subject: e.target.value })); sim.attempt('field:subject', 'type', e.target.value); }} className={cn('flex-1 text-sm outline-none bg-transparent', act('field:subject') && ring)} placeholder="Assunto do email" />
                </div>
                <textarea value={compose.body} onChange={(e) => { setCompose((c) => ({ ...c, body: e.target.value })); sim.attempt('field:body', 'type', e.target.value); }} rows={4} className={cn('w-full text-sm outline-none bg-transparent resize-none', act('field:body') && ring)} placeholder="Escreve a tua mensagem..." />
                <div className="flex justify-end">
                  <button onClick={() => click('btn:send', () => {
                    setEmails((prev) => [...prev, { id: 'sent_' + Math.random().toString(36).slice(2, 6), from: fullName || 'Eu', fromEmail: email, subject: compose.subject || '(sem assunto)', preview: compose.body.slice(0, 50), body: compose.body, folder: 'sent', unread: false, flagged: false }]);
                    setCompose({ open: false, to: '', subject: '', body: '' });
                  })} className={cn('inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-sky-600 text-white text-sm font-medium', act('btn:send') && ring)}><Send className="w-4 h-4" /> Enviar</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Event modal */}
        {eventModal.open && (
          <div className="absolute inset-0 z-40 flex items-center justify-center bg-black/30 p-3">
            <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-sky-700 text-white"><span className="text-sm font-medium">Novo evento</span><button onClick={() => setEventModal((c) => ({ ...c, open: false }))} className="p-1 hover:bg-white/15 rounded"><X className="w-4 h-4" /></button></div>
              <div className="p-4 space-y-3">
                <div><label className="text-xs text-slate-400">Título</label><input value={eventModal.title} onChange={(e) => { setEventModal((c) => ({ ...c, title: e.target.value })); sim.attempt('field:eventtitle', 'type', e.target.value); }} className={cn('w-full mt-1 px-2 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-sm bg-transparent outline-none', act('field:eventtitle') && ring)} placeholder="Ex: Consulta médica" /></div>
                <div><label className="text-xs text-slate-400">Dia</label><input value={eventModal.date} onChange={(e) => { setEventModal((c) => ({ ...c, date: e.target.value })); sim.attempt('field:eventdate', 'type', e.target.value); }} className={cn('w-full mt-1 px-2 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-sm bg-transparent outline-none', act('field:eventdate') && ring)} placeholder="Ex: 7" /></div>
                <button onClick={() => click('btn:saveevent', () => { setEvents((p) => [...p, { title: eventModal.title || 'Evento', date: eventModal.date || '1' }]); setEventModal({ open: false, title: '', date: '' }); })} className={cn('w-full px-4 py-2 rounded-md bg-sky-600 text-white text-sm font-medium', act('btn:saveevent') && ring)}>Guardar evento</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </SimChrome>
  );
}
