'use client';

import { useState } from 'react';
import {
  Search, Plus, FolderPlus, Upload, Folder, FileText, Image as ImageIcon,
  MoreHorizontal, Share2, Trash2, Download, Pencil, RotateCcw, Users, HardDrive, X, Copy,
} from 'lucide-react';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { cn } from '@/lib/utils';
import type { SurfaceProps } from '@/lib/sim/types';
import { normalizeText, useSim } from '../sim-context';
import { BrowserWindow } from '../ui/browser-window';
import { HIGHLIGHT } from '../ui/highlight';

interface CloudItem {
  id: string;
  name: string;
  kind: 'folder' | 'doc' | 'photo';
  modified: string;
  size: string;
  deleted?: boolean;
  shared?: boolean;
}

const DEFAULT_ITEMS: CloudItem[] = [
  { id: 'f_fotos', name: 'Fotos de Família', kind: 'folder', modified: 'há 2 dias', size: '12 itens' },
  { id: 'd_receitas', name: 'Receitas.docx', kind: 'doc', modified: 'ontem', size: '34 KB' },
  { id: 'd_exames', name: 'Exames_Medicos.pdf', kind: 'doc', modified: '10/11/2026', size: '1,2 MB' },
  { id: 'p_praia', name: 'Algarve_2026.jpg', kind: 'photo', modified: '15/08/2026', size: '2,8 MB', shared: true },
  { id: 'd_antigo', name: 'Rascunho_Antigo.docx', kind: 'doc', modified: '01/10/2026', size: '18 KB', deleted: true },
];

export function OneDriveSurface({ scenario, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [items, setItems] = useState<CloudItem[]>(() => JSON.parse(JSON.stringify(data.items ?? DEFAULT_ITEMS)));
  const [section, setSection] = useState<'files' | 'shared' | 'recycle'>(data.startSection ?? 'files');
  const [search, setSearch] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [newFolderOpen, setNewFolderOpen] = useState(false);
  const [folderName, setFolderName] = useState('');
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [shareItem, setShareItem] = useState<CloudItem | null>(null);
  const [shareEmail, setShareEmail] = useState('');
  const [renameItem, setRenameItem] = useState<CloudItem | null>(null);
  const [renameVal, setRenameVal] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const visible = items.filter((item) => {
    if (section === 'recycle') return !!item.deleted;
    if (item.deleted) return false;
    if (section === 'shared' && !item.shared) return false;
    if (submitted) return normalizeText(item.name).includes(normalizeText(submitted));
    return true;
  });

  const itemIcon = (kind: CloudItem['kind']) =>
    kind === 'folder' ? <Folder className="size-4 text-amber-500 fill-amber-400/40 shrink-0" />
      : kind === 'photo' ? <ImageIcon className="size-4 text-sky-600 shrink-0" />
        : <FileText className="size-4 text-blue-700 shrink-0" />;

  return (
    <BrowserWindow tabs={[{ title: 'OneDrive — Os meus ficheiros', icon: <AppLogo app="onedrive" alt="" className="size-4" /> }]} url="onedrive.live.com" initials={initials} canGoBack={false}>
      <div className="relative flex flex-col min-h-[460px] bg-[#f5f5f5] text-slate-900">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-2 bg-[#0078D4] text-white">
          <div className="flex items-center gap-2 font-semibold text-sm">
            <AppLogo app="onedrive" alt="" className="size-5 bg-white rounded p-0.5" />
            <span>OneDrive</span>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (search.trim() && sim.attempt('search', 'key', 'Enter')) {
                setSubmitted(search.trim());
                setSection('files');
              }
            }}
            className={cn('flex-1 max-w-md mx-auto flex items-center gap-2 rounded-md bg-white/95 text-slate-900 px-3 py-1', hl('search'))}
          >
            <Search className="size-4 text-slate-500 shrink-0" />
            <input
              type="search"
              aria-label="Procurar tudo"
              value={search}
              onChange={(e) => { setSearch(e.target.value); sim.attempt('search', 'type', e.target.value); }}
              placeholder="Procurar tudo"
              className="flex-1 min-w-0 bg-transparent text-sm outline-none"
            />
          </form>
        </div>

        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <aside className="relative w-44 shrink-0 border-r border-slate-200 bg-white p-3 flex flex-col gap-1">
            <div className="relative mb-2">
              <button
                type="button"
                onClick={() => click('btn:addnew', () => setAddOpen((o) => !o))}
                className={cn('w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0078D4] hover:bg-blue-700 text-white px-3 py-2 text-xs font-semibold shadow-xs', hl('btn:addnew'))}
              >
                <Plus className="size-4" /> Adicionar novo
              </button>
              {addOpen && (
                <div className="absolute left-0 top-full mt-1 z-30 w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-xl text-xs">
                  <button
                    type="button"
                    onClick={() => click('menu:newfolder', () => { setAddOpen(false); setFolderName(''); setNewFolderOpen(true); })}
                    className={cn('flex w-full items-center gap-2 rounded px-2.5 py-2 hover:bg-slate-100 text-left', hl('menu:newfolder'))}
                  >
                    <FolderPlus className="size-4 text-amber-600" /> Pasta
                  </button>
                  <button
                    type="button"
                    onClick={() => click('menu:upload', () => {
                      setAddOpen(false);
                      setSection('files');
                      setItems((prev) => [{ id: 'up_' + String(Date.now()), name: 'Carta_Seguranca_Social.pdf', kind: 'doc', modified: 'agora mesmo', size: '240 KB' }, ...prev]);
                      setNotice('Ficheiro "Carta_Seguranca_Social.pdf" carregado para o OneDrive.');
                    })}
                    className={cn('flex w-full items-center gap-2 rounded px-2.5 py-2 hover:bg-slate-100 text-left', hl('menu:upload'))}
                  >
                    <Upload className="size-4 text-blue-600" /> Carregar ficheiros
                  </button>
                </div>
              )}
            </div>

            <button type="button" onClick={() => click('nav:files', () => { setSection('files'); setSubmitted(''); setSearch(''); setMenuFor(null); })} className={cn('flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-left hover:bg-slate-100', section === 'files' && 'bg-blue-50 text-[#0078D4] font-semibold', hl('nav:files'))}>
              <HardDrive className="size-4" /> Os meus ficheiros
            </button>
            <button type="button" onClick={() => click('nav:shared', () => { setSection('shared'); setMenuFor(null); })} className={cn('flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-left hover:bg-slate-100', section === 'shared' && 'bg-blue-50 text-[#0078D4] font-semibold', hl('nav:shared'))}>
              <Users className="size-4" /> Partilhados
            </button>
            <button type="button" onClick={() => click('nav:recycle', () => { setSection('recycle'); setMenuFor(null); })} className={cn('flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-left hover:bg-slate-100', section === 'recycle' && 'bg-blue-50 text-[#0078D4] font-semibold', hl('nav:recycle'))}>
              <Trash2 className="size-4" /> Reciclagem
            </button>
          </aside>

          {/* Content */}
          <div className="flex-1 p-4 overflow-y-auto max-h-[430px]">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-semibold">
                {section === 'recycle' ? 'Reciclagem' : section === 'shared' ? 'Partilhados' : submitted ? `Resultados para «${submitted}»` : 'Os meus ficheiros'}
              </h3>
              {notice && <span className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md px-2.5 py-1">{notice}</span>}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white overflow-visible">
              <div className="grid grid-cols-[1fr_90px_70px_40px] gap-2 px-3 py-2 border-b border-slate-200 text-[11px] font-semibold text-slate-500">
                <span>Nome</span>
                <span>Modificado</span>
                <span>Tamanho</span>
                <span />
              </div>
              {visible.length === 0 ? (
                <p className="p-6 text-center text-xs text-slate-500">Sem itens nesta pasta.</p>
              ) : (
                visible.map((item) => (
                  <div
                    key={item.id}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      if (sim.attempt('item:' + item.id, 'rightclick')) setMenuFor(item.id);
                    }}
                    className={cn('relative grid grid-cols-[1fr_90px_70px_40px] items-center gap-2 px-3 py-2.5 border-b border-slate-100 last:border-b-0 text-xs hover:bg-slate-50', hl('item:' + item.id))}
                  >
                    <span className="flex items-center gap-2 min-w-0 font-medium">
                      {itemIcon(item.kind)}
                      <span className="truncate">{item.name}</span>
                      {item.shared && <span className="text-[10px] rounded bg-blue-50 text-blue-700 px-1.5 py-0.5 shrink-0">Partilhado</span>}
                    </span>
                    <span className="text-slate-500 truncate">{item.modified}</span>
                    <span className="text-slate-500 truncate">{item.size}</span>
                    <button
                      type="button"
                      aria-label={`Mais ações para ${item.name}`}
                      onClick={() => click('more:' + item.id, () => setMenuFor(menuFor === item.id ? null : item.id))}
                      className={cn('p-1 rounded hover:bg-slate-200 justify-self-end', hl('more:' + item.id))}
                    >
                      <MoreHorizontal className="size-4" />
                    </button>

                    {menuFor === item.id && (
                      <div className="absolute right-3 top-full z-30 w-44 rounded-lg border border-slate-200 bg-white p-1 shadow-xl text-xs">
                        {section === 'recycle' ? (
                          <button
                            type="button"
                            onClick={() => click('menu:restore', () => {
                              setItems((prev) => prev.map((x) => x.id === item.id ? { ...x, deleted: false } : x));
                              setMenuFor(null);
                              setNotice(`"${item.name}" restaurado.`);
                            })}
                            className={cn('flex w-full items-center gap-2 rounded px-2.5 py-2 hover:bg-slate-100', hl('menu:restore'))}
                          >
                            <RotateCcw className="size-3.5 text-emerald-600" /> Restaurar
                          </button>
                        ) : (
                          <>
                            <button type="button" onClick={() => click('menu:share', () => { setShareItem(item); setShareEmail(''); setMenuFor(null); })} className={cn('flex w-full items-center gap-2 rounded px-2.5 py-1.5 hover:bg-slate-100', hl('menu:share'))}><Share2 className="size-3.5" /> Partilhar</button>
                            <button type="button" onClick={() => click('menu:rename', () => { setRenameItem(item); setRenameVal(item.name); setMenuFor(null); })} className={cn('flex w-full items-center gap-2 rounded px-2.5 py-1.5 hover:bg-slate-100', hl('menu:rename'))}><Pencil className="size-3.5" /> Mudar o nome</button>
                            <button type="button" onClick={() => click('menu:download', () => { setMenuFor(null); setNotice(`A transferir "${item.name}"…`); })} className={cn('flex w-full items-center gap-2 rounded px-2.5 py-1.5 hover:bg-slate-100', hl('menu:download'))}><Download className="size-3.5" /> Transferir</button>
                            <button type="button" onClick={() => click('menu:delete', () => { setItems((prev) => prev.map((x) => x.id === item.id ? { ...x, deleted: true } : x)); setMenuFor(null); })} className={cn('flex w-full items-center gap-2 rounded px-2.5 py-1.5 text-red-600 hover:bg-red-50', hl('menu:delete'))}><Trash2 className="size-3.5" /> Eliminar</button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* New folder dialog */}
        {newFolderOpen && (
          <div className="absolute inset-0 z-40 bg-black/35 flex items-center justify-center p-4">
            <section role="dialog" aria-label="Criar uma pasta" className="w-full max-w-xs rounded-xl bg-white p-4 shadow-2xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm">Criar uma pasta</h4>
                <button type="button" aria-label="Fechar" onClick={() => setNewFolderOpen(false)}><X className="size-4" /></button>
              </div>
              <input
                autoFocus
                aria-label="Nome da pasta"
                value={folderName}
                onChange={(e) => { setFolderName(e.target.value); sim.attempt('field:foldername', 'type', e.target.value); }}
                placeholder="Introduza o nome da pasta"
                className={cn('w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm outline-none', hl('field:foldername'))}
              />
              <button
                type="button"
                disabled={!folderName.trim()}
                onClick={() => click('btn:createfolder', () => {
                  setItems((prev) => [{ id: 'cf_' + String(Date.now()), name: folderName.trim(), kind: 'folder', modified: 'agora mesmo', size: '0 itens' }, ...prev]);
                  setNewFolderOpen(false);
                })}
                className={cn('w-full rounded-md bg-[#0078D4] disabled:opacity-40 py-2 text-xs font-semibold text-white', hl('btn:createfolder'))}
              >
                Criar
              </button>
            </section>
          </div>
        )}

        {/* Rename dialog */}
        {renameItem && (
          <div className="absolute inset-0 z-40 bg-black/35 flex items-center justify-center p-4">
            <section role="dialog" aria-label="Mudar o nome" className="w-full max-w-xs rounded-xl bg-white p-4 shadow-2xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm">Mudar o nome</h4>
                <button type="button" aria-label="Fechar" onClick={() => setRenameItem(null)}><X className="size-4" /></button>
              </div>
              <input
                autoFocus
                aria-label="Novo nome"
                value={renameVal}
                onFocus={(e) => e.target.select()}
                onChange={(e) => { setRenameVal(e.target.value); sim.attempt('field:rename', 'type', e.target.value); }}
                className={cn('w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm outline-none', hl('field:rename'))}
              />
              <button
                type="button"
                disabled={!renameVal.trim()}
                onClick={() => click('btn:saverename', () => {
                  setItems((prev) => prev.map((x) => x.id === renameItem.id ? { ...x, name: renameVal.trim() } : x));
                  setRenameItem(null);
                })}
                className={cn('w-full rounded-md bg-[#0078D4] disabled:opacity-40 py-2 text-xs font-semibold text-white', hl('btn:saverename'))}
              >
                Guardar
              </button>
            </section>
          </div>
        )}

        {/* Share dialog */}
        {shareItem && (
          <div className="absolute inset-0 z-40 bg-black/35 flex items-center justify-center p-4">
            <section role="dialog" aria-label="Partilhar" className="w-full max-w-sm rounded-xl bg-white p-4 shadow-2xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm truncate">Partilhar «{shareItem.name}»</h4>
                <button type="button" aria-label="Fechar" onClick={() => setShareItem(null)}><X className="size-4" /></button>
              </div>
              <input
                autoFocus
                aria-label="Adicionar um nome ou e-mail"
                value={shareEmail}
                onChange={(e) => { setShareEmail(e.target.value); sim.attempt('field:shareemail', 'type', e.target.value); }}
                placeholder="Adicionar um nome ou e-mail"
                className={cn('w-full rounded-md border border-slate-300 px-3 py-1.5 text-sm outline-none', hl('field:shareemail'))}
              />
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => click('btn:copylink', () => {
                    setItems((prev) => prev.map((x) => x.id === shareItem.id ? { ...x, shared: true } : x));
                    setShareItem(null);
                    setNotice('Ligação copiada.');
                  })}
                  className={cn('inline-flex items-center gap-1.5 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium hover:bg-slate-50', hl('btn:copylink'))}
                >
                  <Copy className="size-3.5" /> Copiar ligação
                </button>
                <button
                  type="button"
                  disabled={!shareEmail.trim()}
                  onClick={() => click('btn:sendshare', () => {
                    setItems((prev) => prev.map((x) => x.id === shareItem.id ? { ...x, shared: true } : x));
                    setShareItem(null);
                    setNotice(`Partilhado com ${shareEmail.trim()}.`);
                  })}
                  className={cn('rounded-md bg-[#0078D4] disabled:opacity-40 px-4 py-1.5 text-xs font-semibold text-white', hl('btn:sendshare'))}
                >
                  Enviar
                </button>
              </div>
            </section>
          </div>
        )}
      </div>
    </BrowserWindow>
  );
}
