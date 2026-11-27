'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import {
  Folder, FileText, Image as ImageIcon, FileSpreadsheet, Music, Monitor,
  HardDrive, Download, FolderPlus, Pencil, Trash2, Copy, Clipboard, ChevronRight, Home,
} from 'lucide-react';

interface Entry {
  id: string;
  name: string;
  kind: 'folder' | 'doc' | 'image' | 'sheet' | 'music';
  parent: string; // location id or folder id
}

const LOCATIONS = [
  { id: 'desktop', name: 'Ambiente de trabalho', icon: Monitor },
  { id: 'documents', name: 'Documentos', icon: FileText },
  { id: 'pictures', name: 'Imagens', icon: ImageIcon },
  { id: 'downloads', name: 'Transferências', icon: Download },
];

const DEFAULT_ENTRIES: Entry[] = [
  { id: 'f_ferias', name: 'Férias 2026', kind: 'folder', parent: 'pictures' },
  { id: 'f_netos', name: 'Fotos dos netos', kind: 'folder', parent: 'pictures' },
  { id: 'img_praia', name: 'praia.jpg', kind: 'image', parent: 'pictures' },
  { id: 'img_jardim', name: 'jardim.jpg', kind: 'image', parent: 'pictures' },
  { id: 'doc_receitas', name: 'Receitas.docx', kind: 'doc', parent: 'documents' },
  { id: 'doc_contas', name: 'Contas.xlsx', kind: 'sheet', parent: 'documents' },
  { id: 'doc_carta', name: 'Carta.docx', kind: 'doc', parent: 'documents' },
  { id: 'dl_manual', name: 'Manual.pdf', kind: 'doc', parent: 'downloads' },
  { id: 'dl_musica', name: 'cancao.mp3', kind: 'music', parent: 'downloads' },
  { id: 'desk_bloco', name: 'Bloco de notas.docx', kind: 'doc', parent: 'desktop' },
  { id: 'f_familia', name: 'Família', kind: 'folder', parent: 'documents' },
];

const KIND_ICON = {
  folder: Folder, doc: FileText, image: ImageIcon, sheet: FileSpreadsheet, music: Music,
} as const;
const KIND_COLOR = {
  folder: 'text-amber-500', doc: 'text-sky-600', image: 'text-emerald-500', sheet: 'text-green-600', music: 'text-fuchsia-500',
} as const;

export function ExplorerSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [entries, setEntries] = useState<Entry[]>(() => JSON.parse(JSON.stringify(data.entries ?? DEFAULT_ENTRIES)));
  const [loc, setLoc] = useState<string>(data.startLocation ?? 'pictures');
  const [selected, setSelected] = useState<string | null>(null);
  const [clipboard, setClipboard] = useState<Entry | null>(null);
  const [newFolder, setNewFolder] = useState<{ active: boolean; name: string }>({ active: false, name: '' });
  const [renaming, setRenaming] = useState<{ active: boolean; name: string }>({ active: false, name: '' });

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-slate-900 rounded-lg animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const current = entries.filter((e) => e.parent === loc);
  const folders = current.filter((e) => e.kind === 'folder');
  const files = current.filter((e) => e.kind !== 'folder');
  const locMeta = LOCATIONS.find((l) => l.id === loc);
  const folderMeta = entries.find((e) => e.id === loc && e.kind === 'folder');
  const crumbName = locMeta?.name ?? folderMeta?.name ?? 'Este PC';

  const openFolder = (e: Entry) => { setLoc(e.id); setSelected(null); setNewFolder({ active: false, name: '' }); setRenaming({ active: false, name: '' }); };

  return (
    <SimChrome appName="Explorador de Ficheiros" icon={<Folder className="w-4 h-4 text-amber-500" />} fullName={fullName} initials={initials}>
      <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">
        {/* Toolbar */}
        <div className="flex items-center gap-1 px-3 py-2 border-b border-slate-200 dark:border-slate-700 flex-wrap">
          <button onClick={() => click('btn:newfolder', () => { setNewFolder({ active: true, name: '' }); setRenaming({ active: false, name: '' }); })} className={cn('inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800', act('btn:newfolder') && ring)}><FolderPlus className="w-4 h-4 text-amber-500" /> Nova pasta</button>
          <button onClick={() => { if (!selected) { sim.attempt('btn:rename', 'click'); return; } click('btn:rename', () => setRenaming({ active: true, name: entries.find((e) => e.id === selected)?.name ?? '' })); }} className={cn('inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40', act('btn:rename') && ring)}><Pencil className="w-4 h-4" /> Mudar o nome</button>
          <button onClick={() => { if (!selected) { sim.attempt('btn:copy', 'click'); return; } click('btn:copy', () => setClipboard(entries.find((e) => e.id === selected) ?? null)); }} className={cn('inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800', act('btn:copy') && ring)}><Copy className="w-4 h-4" /> Copiar</button>
          <button onClick={() => click('btn:paste', () => { if (clipboard) { const id = 'c_' + Math.random().toString(36).slice(2, 7); setEntries((p) => [...p, { ...clipboard, id, name: clipboard.name.replace(/(\.[^.]+)?$/, ' - Cópia$1'), parent: loc }]); } })} className={cn('inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800', act('btn:paste') && ring)}><Clipboard className="w-4 h-4" /> Colar</button>
          <button onClick={() => { if (!selected) { sim.attempt('btn:delete', 'click'); return; } click('btn:delete', () => { setEntries((p) => p.filter((e) => e.id !== selected)); setSelected(null); }); }} className={cn('inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-800 text-red-500', act('btn:delete') && ring)}><Trash2 className="w-4 h-4" /> Eliminar</button>
        </div>

        {/* Breadcrumb */}
        <div className="flex items-center gap-1 px-3 py-1.5 text-xs text-slate-500 border-b border-slate-100 dark:border-slate-800">
          <Home className="w-3.5 h-3.5" /> <ChevronRight className="w-3 h-3" /> <span className="font-medium text-slate-700 dark:text-slate-200">{crumbName}</span>
        </div>

        <div className="flex h-[380px]">
          {/* Sidebar */}
          <div className="w-48 shrink-0 border-r border-slate-200 dark:border-slate-700 p-2 overflow-y-auto bg-slate-50 dark:bg-slate-800/50">
            <div className="px-2 py-1 text-[10px] uppercase tracking-wide text-slate-400">Acesso rápido</div>
            {LOCATIONS.map((l) => {
              const Icon = l.icon;
              return (
                <button key={l.id} onClick={() => click('loc:' + l.id, () => openFolder({ id: l.id } as Entry))} className={cn('w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm text-left', loc === l.id ? 'bg-amber-100 dark:bg-amber-900/30 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-700/50', act('loc:' + l.id) && ring)}>
                  <Icon className="w-4 h-4 text-amber-500 shrink-0" /><span className="truncate">{l.name}</span>
                </button>
              );
            })}
            <div className="mt-2 px-2 py-1 text-[10px] uppercase tracking-wide text-slate-400">Este PC</div>
            <div className="w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm text-slate-500"><HardDrive className="w-4 h-4 shrink-0" /><span className="truncate">Disco Local (C:)</span></div>
          </div>

          {/* Main area */}
          <div className="flex-1 overflow-y-auto p-3">
            {current.length === 0 && !newFolder.active && (
              <div className="h-full flex flex-col items-center justify-center text-slate-300 dark:text-slate-600"><Folder className="w-10 h-10 mb-2" /><p className="text-sm">Esta pasta está vazia</p></div>
            )}
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {[...folders, ...files].map((e) => {
                const Icon = KIND_ICON[e.kind];
                const isRenaming = renaming.active && selected === e.id;
                return (
                  <div
                    key={e.id}
                    onClick={() => {
                      if (e.kind === 'folder') { click('item:' + e.id, () => setSelected(e.id)); }
                      else { click('item:' + e.id, () => setSelected(e.id)); }
                    }}
                    onDoubleClick={() => { if (e.kind === 'folder') { if (sim.attempt('item:' + e.id, 'dblclick')) openFolder(e); } }}
                    className={cn('group flex flex-col items-center gap-1.5 p-2 rounded-lg cursor-pointer border border-transparent', selected === e.id ? 'bg-sky-100 dark:bg-sky-900/40 border-sky-300 dark:border-sky-700' : 'hover:bg-slate-100 dark:hover:bg-slate-800', act('item:' + e.id) && ring)}
                  >
                    <Icon className={cn('w-9 h-9', KIND_COLOR[e.kind])} />
                    {isRenaming ? (
                      <input
                        autoFocus
                        value={renaming.name}
                        onClick={(ev) => ev.stopPropagation()}
                        onChange={(ev) => { const v = ev.target.value; setRenaming((p) => ({ ...p, name: v })); setEntries((p) => p.map((x) => x.id === e.id ? { ...x, name: v } : x)); sim.attempt('field:rename', 'type', v); }}
                        onKeyDown={(ev) => { if (ev.key === 'Enter') { setRenaming({ active: false, name: '' }); } }}
                        className={cn('w-full text-center text-[11px] px-1 py-0.5 rounded border border-sky-400 bg-white dark:bg-slate-900 outline-none', act('field:rename') && ring)}
                      />
                    ) : (
                      <span className="text-[11px] text-center leading-tight break-words w-full line-clamp-2">{e.name}</span>
                    )}
                  </div>
                );
              })}
              {newFolder.active && (
                <div className="flex flex-col items-center gap-1.5 p-2 rounded-lg border border-sky-300">
                  <Folder className="w-9 h-9 text-amber-500" />
                  <input
                    autoFocus
                    value={newFolder.name}
                    onChange={(e) => { setNewFolder((p) => ({ ...p, name: e.target.value })); sim.attempt('field:foldername', 'type', e.target.value); }}
                    onKeyDown={(e) => { if (e.key === 'Enter') { const nm = newFolder.name.trim() || 'Nova pasta'; setEntries((p) => [...p, { id: 'nf_' + Math.random().toString(36).slice(2, 7), name: nm, kind: 'folder', parent: loc }]); setNewFolder({ active: false, name: '' }); } }}
                    placeholder="Nome"
                    className={cn('w-full text-center text-[11px] px-1 py-0.5 rounded border border-sky-400 bg-white dark:bg-slate-900 outline-none', act('field:foldername') && ring)}
                  />
                  <button onClick={() => click('btn:createfolder', () => { const nm = newFolder.name.trim() || 'Nova pasta'; setEntries((p) => [...p, { id: 'nf_' + Math.random().toString(36).slice(2, 7), name: nm, kind: 'folder', parent: loc }]); setNewFolder({ active: false, name: '' }); })} className={cn('text-[10px] px-2 py-0.5 rounded bg-sky-600 text-white font-medium', act('btn:createfolder') && ring)}>Criar</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className="px-3 py-1.5 border-t border-slate-200 dark:border-slate-700 text-[11px] text-slate-400 flex items-center justify-between">
          <span>{current.length} itens</span>
          {selected && <span>1 item selecionado</span>}
        </div>
      </div>
    </SimChrome>
  );
}
