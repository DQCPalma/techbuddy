'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { normalizeText, useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { HIGHLIGHT } from '../ui/highlight';
import type { SurfaceProps } from '@/lib/sim/types';
import {
  Mail, Calendar as CalIcon, Search, Plus, Inbox, Send, FileText, Trash2,
  Reply, Forward, FolderPlus, FolderInput, Flag, X, Folder, ChevronDown,
} from 'lucide-react';

interface Email {
  id: string; from: string; fromEmail: string; subject: string;
  preview: string; body: string; folder: string; unread: boolean; flagged: boolean;
}
interface CFolder { id: string; name: string; }

const SYS_FOLDERS = [
  { id: 'inbox', name: 'Caixa de entrada', icon: Inbox },
  { id: 'sent', name: 'Itens Enviados', icon: Send },
  { id: 'drafts', name: 'Rascunhos', icon: FileText },
  { id: 'trash', name: 'Itens Eliminados', icon: Trash2 },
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
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [folderMenu, setFolderMenu] = useState(false);
  const [recipientConfirmed, setRecipientConfirmed] = useState(false);

  const [compose, setCompose] = useState<{ open: boolean; to: string; subject: string; body: string }>({ open: false, to: '', subject: '', body: '' });
  const [newFolder, setNewFolder] = useState<{ active: boolean; name: string }>({ active: false, name: '' });
  const [moveOpen, setMoveOpen] = useState(false);
  const [events, setEvents] = useState<{ title: string; date: string }[]>(() => JSON.parse(JSON.stringify(data.events ?? [])));
  const [eventModal, setEventModal] = useState<{ open: boolean; title: string; date: string }>({ open: false, title: '', date: '' });

  const act = (id: string) => sim.isActive(id);
  const ring = HIGHLIGHT;

  const visibleEmails = emails.filter((e) => e.folder === folder && normalizeText(`${e.subject} ${e.from} ${e.preview}`).includes(normalizeText(submittedSearch)));
  const openEmail = emails.find((e) => e.id === openId) || null;

  const click = (id: string, effect?: () => void) => {
    if (sim.attempt(id, 'click')) effect?.();
  };

  return (
    <SimChrome appName={`Outlook — ${email}`} icon={<AppLogo app="outlook" alt="" className="size-4" />} fullName={fullName} initials={initials}>
      <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">
        {/* Ribbon */}
        <div className="flex items-center gap-3 border-b border-slate-200 bg-sky-50 px-3 py-2 text-slate-900">
          <span className="rounded px-2 py-1 font-semibold text-sky-900">Base</span>
          {view === 'mail' && (
          <button
            onClick={() => click('btn:newmail', () => { setRecipientConfirmed(false); setCompose({ open: true, to: '', subject: '', body: '' }); })}
            className={cn('inline-flex items-center gap-1.5 rounded-lg bg-sky-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-sky-900', act('btn:newmail') && ring)}
          >
            <Plus className="w-4 h-4" /> Novo e-mail
          </button>
          )}
          <div className="relative ml-auto max-w-xs flex-1">
            <Search className="absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-slate-600" />
            <input
              aria-label="Procurar"
              value={search}
              onChange={(e) => { setSearch(e.target.value); sim.attempt('search', 'type', e.target.value); }}
              onKeyDown={(event) => { if (event.key === 'Enter' && sim.attempt('search', 'key', 'Enter')) setSubmittedSearch(search); }}
              placeholder="Procurar"
              className={cn('w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-8 pr-2 text-sm outline-none', act('search') && ring)}
            />
          </div>
        </div>

        <div className="flex h-[420px]">
          <nav aria-label="Aplicações do Outlook" className="flex w-11 shrink-0 flex-col gap-1 border-r border-slate-200 bg-slate-50 p-1">
            <button type="button" aria-label="Correio" onClick={() => click('nav:mail', () => setView('mail'))} className={cn('rounded-lg p-2 hover:bg-sky-100', view === 'mail' && 'bg-sky-100 text-sky-900')}><Mail className="size-4" /></button>
            <button type="button" aria-label="Calendário" title="Calendário" onClick={() => click('nav:calendar', () => setView('calendar'))} className={cn('rounded-lg p-2 hover:bg-sky-100', view === 'calendar' && 'bg-sky-100 text-sky-900', act('nav:calendar') && ring)}><CalIcon className="size-4" /></button>
          </nav>
          {view === 'mail' && <div className="relative w-28 shrink-0 border-r border-slate-200 bg-slate-50 p-2 sm:w-44">
            <button type="button" title={email} onContextMenu={(event) => { event.preventDefault(); if (sim.attempt('account:mail', 'rightclick')) setFolderMenu(true); }} className={cn('mb-2 flex w-full items-center gap-1 rounded px-1 py-1 text-left text-xs font-semibold hover:bg-slate-100', act('account:mail') && ring)}>
              <ChevronDown className="size-3.5 shrink-0" /> <span className="truncate">{email}</span>
            </button>
            {folderMenu && (
              <div className="absolute left-2 top-8 z-30 w-40 rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
                <button type="button" onClick={() => click('btn:newfolder', () => { setNewFolder({ active: true, name: '' }); setFolderMenu(false); })} className={cn('flex w-full items-center gap-2 rounded px-2 py-1.5 text-left hover:bg-slate-100', act('btn:newfolder') && ring)}><FolderPlus className="size-4" /> Criar nova pasta</button>
              </div>
            )}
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
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') setNewFolder({ active: false, name: '' });
                    if (event.key === 'Enter' && newFolder.name.trim() && sim.attempt('field:foldername', 'key', 'Enter')) {
                      setFolders((previous) => [...previous, { id: 'cf_' + String(Date.now()), name: newFolder.name.trim() }]);
                      setNewFolder({ active: false, name: '' });
                    }
                  }}
                  placeholder="Nome da pasta"
                  className={cn('w-full px-2 py-1.5 rounded-md border border-sky-400 text-sm bg-white dark:bg-slate-900 outline-none', act('field:foldername') && ring)}
                />
              </div>
            )}
          </div>}

          {/* Main */}
          {view === 'mail' ? (
            <>
              {/* List */}
              <div className="w-32 shrink-0 overflow-y-auto border-r border-slate-200 sm:w-60">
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
                      <button onClick={() => click('btn:reply', () => { setRecipientConfirmed(true); setCompose({ open: true, to: openEmail.fromEmail, subject: 'Re: ' + openEmail.subject, body: '' }); })} className={cn('inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200', act('btn:reply') && ring)}><Reply className="w-3.5 h-3.5" /> Responder</button>
                      <button onClick={() => click('btn:forward', () => { setRecipientConfirmed(false); setCompose({ open: true, to: '', subject: 'Enc: ' + openEmail.subject, body: '\n\n--- Mensagem reencaminhada ---\n' + openEmail.body }); })} className={cn('inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200', act('btn:forward') && ring)}><Forward className="w-3.5 h-3.5" /> Reencaminhar</button>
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
                  const ev = events.find((e) => Number(e.date.split('/')[0]) === day);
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
          <div className="absolute inset-y-14 left-12 right-3 z-20 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg sm:left-[15rem]">
            <div className="flex items-center justify-between border-b border-slate-200 bg-sky-50 px-4 py-2.5">
              <button disabled={!recipientConfirmed} onClick={() => click('btn:send', () => {
                setEmails((prev) => [...prev, { id: 'sent_' + String(Date.now()), from: fullName || 'Eu', fromEmail: email, subject: compose.subject || '(sem assunto)', preview: compose.body.slice(0, 50), body: compose.body, folder: 'sent', unread: false, flagged: false }]);
                setCompose({ open: false, to: '', subject: '', body: '' });
              })} className={cn('inline-flex items-center gap-1.5 rounded-lg bg-sky-800 px-4 py-2 text-sm font-medium text-white disabled:opacity-50', act('btn:send') && ring)}><Send className="size-4" /> Enviar</button>
              <button aria-label="Fechar mensagem" onClick={() => setCompose((c) => ({ ...c, open: false }))} className="rounded p-1 hover:bg-slate-100"><X className="size-4" /></button>
              </div>
              <div className="p-4 space-y-2">
                <label className="flex items-center gap-2 border-b border-slate-200 pb-2">
                  <span className="w-14 text-xs font-medium">Para</span>
                  {recipientConfirmed ? <span className="truncate rounded-md bg-sky-50 px-2 py-1 text-sm text-sky-900">{compose.to}</span> : (
                    <input value={compose.to} onChange={(e) => { setCompose((c) => ({ ...c, to: e.target.value })); sim.attempt('field:to', 'type', e.target.value); }} onKeyDown={(event) => {
                      if (event.key === 'Enter' && compose.to.includes('@') && sim.attempt('field:to', 'key', 'Enter')) setRecipientConfirmed(true);
                    }} className={cn('min-w-0 flex-1 bg-transparent text-sm outline-none', act('field:to') && ring)} />
                  )}
                </label>
                <label className="flex items-center gap-2 border-b border-slate-200 pb-2">
                  <span className="w-14 text-xs font-medium">Assunto</span>
                  <input value={compose.subject} onChange={(e) => { setCompose((c) => ({ ...c, subject: e.target.value })); sim.attempt('field:subject', 'type', e.target.value); }} className={cn('min-w-0 flex-1 bg-transparent text-sm outline-none', act('field:subject') && ring)} />
                </label>
                <textarea aria-label="Corpo da mensagem" value={compose.body} onChange={(e) => { setCompose((c) => ({ ...c, body: e.target.value })); sim.attempt('field:body', 'type', e.target.value); }} rows={6} className={cn('w-full resize-none bg-transparent text-sm outline-none', act('field:body') && ring)} />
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
                <label className="block text-xs text-slate-600">Data de início<input value={eventModal.date} onChange={(e) => { setEventModal((c) => ({ ...c, date: e.target.value })); sim.attempt('field:eventdate', 'type', e.target.value); }} className={cn('mt-1 block w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm', act('field:eventdate') && ring)} placeholder="DD/MM/AAAA" /></label>
                <button onClick={() => click('btn:saveevent', () => { setEvents((p) => [...p, { title: eventModal.title, date: eventModal.date }]); setEventModal({ open: false, title: '', date: '' }); })} className={cn('rounded-md bg-sky-800 px-4 py-2 text-sm font-medium text-white', act('btn:saveevent') && ring)}>Guardar</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </SimChrome>
  );
}
