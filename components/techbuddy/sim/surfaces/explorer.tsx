'use client';

// Windows 11 File Explorer ("Explorador de Ficheiros"), pt-PT.
// Reference surface for docs/SIMULATIONS.md: every action works the way it
// does on a real PC (right-click menus, inline rename, drag & drop, shortcuts).

import { useCallback, useRef, useState, type DragEvent, type MouseEvent } from 'react';
import {
  ArrowLeft, ArrowRight, ArrowUp, RotateCw, ChevronRight, ChevronDown, Search, Plus, X,
  Scissors, Copy, ClipboardPaste, TextCursorInput, Share, Trash2, ArrowUpDown, LayoutGrid, MoreHorizontal,
  Home, Images, Monitor, Download, FileText, Image as ImageIcon, Music, Video, HardDrive, Network, Pin,
  FolderOpen, SquareArrowOutUpRight, FileArchive, Wrench, Link, AppWindow, PanelRight, List, Undo2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { SurfaceProps } from '@/lib/sim/types';
import { useSim, keyCombo } from '../sim-context';
import { WinWindow } from '../ui/win-window';
import { ContextMenu, menuPositionFromEvent, menuRows, type MenuItem, type MenuPosition, type QuickAction } from '../ui/context-menu';
import { FileIcon, FolderIcon, FILE_TYPE_LABEL, type FileKind } from '../ui/file-icons';
import { HIGHLIGHT } from '../ui/highlight';

interface Entry {
  id: string;
  name: string;
  kind: FileKind;
  parent: string; // location id or folder id
  modified: string;
  size?: string;
}

type LocId = 'desktop' | 'downloads' | 'documents' | 'pictures' | 'music' | 'videos';

const LOCATIONS: { id: LocId; name: string; icon: React.ReactNode }[] = [
  { id: 'desktop', name: 'Ambiente de Trabalho', icon: <Monitor className="w-4 h-4 text-sky-600" /> },
  { id: 'downloads', name: 'Transferências', icon: <Download className="w-4 h-4 text-emerald-600" /> },
  { id: 'documents', name: 'Documentos', icon: <FileText className="w-4 h-4 text-slate-500" /> },
  { id: 'pictures', name: 'Imagens', icon: <ImageIcon className="w-4 h-4 text-sky-500" /> },
  { id: 'music', name: 'Música', icon: <Music className="w-4 h-4 text-orange-500" /> },
  { id: 'videos', name: 'Vídeos', icon: <Video className="w-4 h-4 text-violet-600" /> },
];

const DEFAULT_ENTRIES: Entry[] = [
  { id: 'f_ferias', name: 'Férias 2026', kind: 'folder', parent: 'pictures', modified: '14/08/2026 18:20' },
  { id: 'f_netos', name: 'Fotos dos netos', kind: 'folder', parent: 'pictures', modified: '02/11/2026 10:05' },
  { id: 'img_praia', name: 'praia.jpg', kind: 'image', parent: 'pictures', modified: '15/08/2026 11:32', size: '2,4 MB' },
  { id: 'img_jardim', name: 'jardim.jpg', kind: 'image', parent: 'pictures', modified: '03/05/2026 16:47', size: '1,9 MB' },
  { id: 'img_neto1', name: 'aniversario do Tiago.jpg', kind: 'image', parent: 'f_netos', modified: '20/10/2026 19:12', size: '3,1 MB' },
  { id: 'f_familia', name: 'Família', kind: 'folder', parent: 'documents', modified: '10/09/2026 09:41' },
  { id: 'doc_receitas', name: 'Receitas.docx', kind: 'word', parent: 'documents', modified: '21/06/2026 15:03', size: '28 KB' },
  { id: 'doc_contas', name: 'Contas da casa.xlsx', kind: 'excel', parent: 'documents', modified: '01/11/2026 20:17', size: '15 KB' },
  { id: 'doc_carta', name: 'Carta.docx', kind: 'word', parent: 'documents', modified: '12/10/2026 12:26', size: '19 KB' },
  { id: 'dl_manual', name: 'Manual da televisão.pdf', kind: 'pdf', parent: 'downloads', modified: '28/09/2026 17:55', size: '4,8 MB' },
  { id: 'dl_musica', name: 'fado.mp3', kind: 'audio', parent: 'downloads', modified: '05/07/2026 21:40', size: '6,2 MB' },
  { id: 'desk_lista', name: 'Lista de compras.txt', kind: 'text', parent: 'desktop', modified: '25/11/2026 08:14', size: '1 KB' },
];

// Pictures open in "Ícones grandes"; everything else in "Detalhes", like Windows.
const LARGE_ICON_LOCATIONS = new Set(['pictures', 'f_ferias', 'f_netos']);

const NOW = '27/11/2026 10:30';

function splitExt(name: string): [string, string] {
  const i = name.lastIndexOf('.');
  return i > 0 ? [name.slice(0, i), name.slice(i)] : [name, ''];
}

/** Windows naming for duplicates: "Nova pasta (2)", "praia - Cópia.jpg". */
function uniqueName(name: string, taken: string[], copy = false): string {
  const [base, ext] = splitExt(name);
  if (copy) {
    let n = `${base} - Cópia${ext}`;
    for (let i = 2; taken.includes(n); i++) n = `${base} - Cópia (${i})${ext}`;
    return n;
  }
  if (!taken.includes(name)) return name;
  for (let i = 2; ; i++) if (!taken.includes(`${base} (${i})${ext}`)) return `${base} (${i})${ext}`;
}

type Menu = { kind: 'item'; id: string; at: MenuPosition } | { kind: 'background'; at: MenuPosition } | { kind: 'new'; at: MenuPosition } | null;

let idSeq = 0;
const newId = () => `n${++idSeq}`;

export function ExplorerSurface({ scenario }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const rootRef = useRef<HTMLDivElement>(null);

  const [entries, setEntries] = useState<Entry[]>(() => structuredClone(data.entries ?? DEFAULT_ENTRIES));
  const [loc, setLoc] = useState<string>(data.startLocation ?? 'pictures');
  const [history, setHistory] = useState<{ back: string[]; forward: string[] }>({ back: [], forward: [] });
  const [selected, setSelected] = useState<string | null>(null);
  const [clipboard, setClipboard] = useState<{ id: string; mode: 'copy' | 'cut' } | null>(null);
  const [renaming, setRenaming] = useState<{ id: string; value: string } | null>(null);
  const [menu, setMenu] = useState<Menu>(null);
  const [search, setSearch] = useState('');

  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const byId = (id: string) => entries.find((e) => e.id === id);

  const locName = (id: string) => LOCATIONS.find((l) => l.id === id)?.name ?? byId(id)?.name ?? 'Este PC';
  const trail = (id: string): string[] => {
    const e = byId(id);
    return e ? [...trail(e.parent), id] : [id];
  };

  const visible = entries
    .filter((e) => e.parent === loc)
    .filter((e) => !search || e.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => (a.kind === 'folder') === (b.kind === 'folder') ? a.name.localeCompare(b.name, 'pt') : a.kind === 'folder' ? -1 : 1);
  const largeIcons = LARGE_ICON_LOCATIONS.has(loc);

  // ---------- actions (the same whether started by menu, command bar or keyboard) ----------

  const navigate = (to: string) => {
    if (to === loc) return;
    setHistory((h) => ({ back: [...h.back, loc], forward: [] }));
    setLoc(to);
    setSelected(null);
    setRenaming(null);
    setSearch('');
  };

  const commitRename = useCallback(() => {
    if (!renaming) return;
    const value = renaming.value.trim();
    if (value) setEntries((p) => p.map((e) => (e.id === renaming.id ? { ...e, name: value, modified: NOW } : e)));
    setRenaming(null);
  }, [renaming]);

  const startRename = (id: string) => {
    const e = byId(id);
    if (e) setRenaming({ id, value: e.name });
  };

  const createFolder = () => {
    const name = uniqueName('Nova pasta', entries.filter((e) => e.parent === loc).map((e) => e.name));
    const id = newId();
    setEntries((p) => [...p, { id, name, kind: 'folder', parent: loc, modified: NOW }]);
    setSelected(id);
    setRenaming({ id, value: name });
  };

  const paste = () => {
    if (!clipboard) return;
    const src = byId(clipboard.id);
    if (!src) return;
    const taken = entries.filter((e) => e.parent === loc).map((e) => e.name);
    if (clipboard.mode === 'cut') {
      setEntries((p) => p.map((e) => (e.id === src.id ? { ...e, parent: loc, name: uniqueName(e.name, taken) } : e)));
      setClipboard(null);
      setSelected(src.id);
    } else {
      const id = newId();
      const name = src.parent === loc || taken.includes(src.name) ? uniqueName(src.name, taken, true) : src.name;
      setEntries((p) => [...p, { ...src, id, name, parent: loc, modified: NOW }]);
      setSelected(id);
    }
  };

  const remove = (id: string) => {
    setEntries((p) => p.filter((e) => e.id !== id && e.parent !== id));
    setSelected(null);
  };

  const open = (id: string) => {
    const e = byId(id);
    if (e?.kind === 'folder') navigate(id);
  };

  const run = (action: string, id: string | null) => {
    switch (action) {
      case 'open': if (id) open(id); break;
      case 'cut': if (id) setClipboard({ id, mode: 'cut' }); break;
      case 'copy': if (id) setClipboard({ id, mode: 'copy' }); break;
      case 'paste': paste(); break;
      case 'rename': if (id) startRename(id); break;
      case 'delete': if (id) remove(id); break;
      case 'new/folder': createFolder(); break;
    }
  };

  // ---------- menus ----------

  const quickFor = (hasItem: boolean): QuickAction[] => [
    { id: 'cut', label: 'Cortar', icon: <Scissors className="w-4 h-4" />, disabled: !hasItem },
    { id: 'copy', label: 'Copiar', icon: <Copy className="w-4 h-4" />, disabled: !hasItem },
    ...(clipboard || !hasItem ? [{ id: 'paste', label: 'Colar', icon: <ClipboardPaste className="w-4 h-4" />, disabled: !clipboard }] : []),
    ...(hasItem
      ? [
          { id: 'rename', label: 'Mudar o nome', icon: <TextCursorInput className="w-4 h-4" /> },
          { id: 'share', label: 'Partilhar', icon: <Share className="w-4 h-4" /> },
          { id: 'delete', label: 'Eliminar', icon: <Trash2 className="w-4 h-4" /> },
        ]
      : []),
  ];

  const NEW_SUBMENU: MenuItem[] = [
    { id: 'new/folder', label: 'Pasta', icon: <FolderIcon size={16} /> },
    { id: 'new/shortcut', label: 'Atalho', icon: <Link className="w-4 h-4" /> },
    { id: 'new/word', label: 'Documento do Microsoft Word', icon: <FileIcon kind="word" size={16} />, separatorBefore: true },
    { id: 'new/excel', label: 'Folha de Cálculo do Microsoft Excel', icon: <FileIcon kind="excel" size={16} /> },
    { id: 'new/text', label: 'Documento de Texto', icon: <FileIcon kind="text" size={16} /> },
  ];

  const itemMenu = (e: Entry): MenuItem[] =>
    e.kind === 'folder'
      ? [
          { id: 'open-tab', label: 'Abrir num novo separador', icon: <FolderOpen className="w-4 h-4" /> },
          { id: 'open-window', label: 'Abrir numa nova janela', icon: <AppWindow className="w-4 h-4" /> },
          { id: 'pin-quick', label: 'Afixar em Acesso rápido', icon: <Pin className="w-4 h-4" /> },
          { id: 'pin-start', label: 'Afixar no Início', icon: <Pin className="w-4 h-4" /> },
          { id: 'zip', label: 'Comprimir para…', icon: <FileArchive className="w-4 h-4" />, submenu: [{ id: 'zip/zip', label: 'Ficheiro ZIP' }, { id: 'zip/7z', label: 'Ficheiro 7z' }] },
          { id: 'copy-path', label: 'Copiar como caminho', icon: <Link className="w-4 h-4" />, shortcut: 'Ctrl+Shift+C' },
          { id: 'properties', label: 'Propriedades', icon: <Wrench className="w-4 h-4" />, shortcut: 'Alt+Enter' },
          { id: 'more', label: 'Mostrar mais opções', icon: <SquareArrowOutUpRight className="w-4 h-4" />, separatorBefore: true },
        ]
      : [
          { id: 'open', label: 'Abrir', icon: <FolderOpen className="w-4 h-4" />, shortcut: 'Enter' },
          { id: 'open-with', label: 'Abrir com', icon: <AppWindow className="w-4 h-4" />, submenu: [{ id: 'open-with/default', label: 'Aplicação predefinida' }, { id: 'open-with/choose', label: 'Escolher outra aplicação' }] },
          { id: 'zip', label: 'Comprimir para…', icon: <FileArchive className="w-4 h-4" />, submenu: [{ id: 'zip/zip', label: 'Ficheiro ZIP' }, { id: 'zip/7z', label: 'Ficheiro 7z' }] },
          { id: 'copy-path', label: 'Copiar como caminho', icon: <Link className="w-4 h-4" />, shortcut: 'Ctrl+Shift+C' },
          { id: 'properties', label: 'Propriedades', icon: <Wrench className="w-4 h-4" />, shortcut: 'Alt+Enter' },
          { id: 'more', label: 'Mostrar mais opções', icon: <SquareArrowOutUpRight className="w-4 h-4" />, separatorBefore: true },
        ];

  const backgroundMenu: MenuItem[] = [
    { id: 'view', label: 'Ver', icon: <LayoutGrid className="w-4 h-4" />, submenu: [{ id: 'view/large', label: 'Ícones grandes' }, { id: 'view/list', label: 'Lista' }, { id: 'view/details', label: 'Detalhes' }] },
    { id: 'sort', label: 'Ordenar por', icon: <ArrowUpDown className="w-4 h-4" />, submenu: [{ id: 'sort/name', label: 'Nome' }, { id: 'sort/date', label: 'Data de modificação' }, { id: 'sort/type', label: 'Tipo' }] },
    { id: 'group', label: 'Agrupar por', icon: <List className="w-4 h-4" />, submenu: [{ id: 'group/none', label: '(Nenhum)' }, { id: 'group/type', label: 'Tipo' }] },
    { id: 'undo', label: 'Anular', icon: <Undo2 className="w-4 h-4" />, shortcut: 'Ctrl+Z', separatorBefore: true },
    { id: 'new', label: 'Novo', icon: <Plus className="w-4 h-4" />, submenu: NEW_SUBMENU, separatorBefore: true },
    { id: 'properties', label: 'Propriedades', icon: <Wrench className="w-4 h-4" />, separatorBefore: true },
    { id: 'more', label: 'Mostrar mais opções', icon: <SquareArrowOutUpRight className="w-4 h-4" />, separatorBefore: true },
  ];

  const openItemMenu = (ev: MouseEvent, e: Entry) => {
    ev.preventDefault();
    ev.stopPropagation();
    setSelected(e.id);
    if (renaming) commitRename();
    if (!sim.attempt('item:' + e.id, 'rightclick')) return setMenu(null);
    setMenu({ kind: 'item', id: e.id, at: menuPositionFromEvent(ev, rootRef.current, menuRows(itemMenu(e), quickFor(true))) });
  };

  const openBackgroundMenu = (ev: MouseEvent) => {
    ev.preventDefault();
    setSelected(null);
    if (!sim.attempt('background', 'rightclick')) return setMenu(null);
    setMenu({ kind: 'background', at: menuPositionFromEvent(ev, rootRef.current, menuRows(backgroundMenu, quickFor(false))) });
  };

  // ---------- keyboard ----------

  const onKeyDown = (ev: React.KeyboardEvent) => {
    if (renaming) return; // the rename box handles its own keys
    const combo = keyCombo(ev);
    if (!combo) return;
    const map: Record<string, string> = { 'Ctrl+C': 'copy', 'Ctrl+X': 'cut', 'Ctrl+V': 'paste', Delete: 'delete', F2: 'rename', Enter: 'open', 'Ctrl+Shift+N': 'new/folder' };
    const action = map[combo];
    if (combo === 'Alt+ArrowLeft' || combo === 'Backspace') {
      ev.preventDefault();
      if (sim.attempt('window', 'key', combo)) goBack();
      return;
    }
    if (!action) return;
    ev.preventDefault();
    if (sim.attempt('window', 'key', combo)) run(action, selected);
  };

  const goBack = () => {
    const prev = history.back[history.back.length - 1];
    if (!prev) return;
    setHistory((h) => ({ back: h.back.slice(0, -1), forward: [loc, ...h.forward] }));
    setLoc(prev);
    setSelected(null);
  };
  const goForward = () => {
    const next = history.forward[0];
    if (!next) return;
    setHistory((h) => ({ back: [...h.back, loc], forward: h.forward.slice(1) }));
    setLoc(next);
    setSelected(null);
  };
  const goUp = () => {
    const e = byId(loc);
    if (e) navigate(e.parent);
  };

  // ---------- drag & drop ----------

  const onDragStart = (ev: DragEvent, e: Entry) => {
    ev.dataTransfer.setData('text/plain', e.id);
    ev.dataTransfer.effectAllowed = 'move';
    setSelected(e.id);
  };
  const dropOn = (ev: DragEvent, targetId: string, parentId: string) => {
    ev.preventDefault();
    const src = ev.dataTransfer.getData('text/plain');
    if (!src || src === parentId) return;
    if (sim.attempt('item:' + src, 'drag', targetId)) {
      setEntries((p) => p.map((e) => (e.id === src ? { ...e, parent: parentId } : e)));
      setSelected(null);
    }
  };
  const allowDrop = (ev: DragEvent) => ev.preventDefault();

  // ---------- render helpers ----------

  const selectItem = (ev: MouseEvent, e: Entry) => {
    ev.stopPropagation();
    if (renaming && renaming.id !== e.id) commitRename();
    setSelected(e.id);
    // Report only the first click of a (possible) double click.
    if (ev.detail === 1) sim.attempt('item:' + e.id, 'click');
  };
  const dblItem = (e: Entry) => {
    if (sim.attempt('item:' + e.id, 'dblclick')) open(e.id);
  };

  const nameOrEditor = (e: Entry, className: string) =>
    renaming?.id === e.id ? (
      <input
        autoFocus
        value={renaming.value}
        onFocus={(ev) => {
          // Windows selects the name without the extension.
          const [base] = splitExt(ev.target.value);
          ev.target.setSelectionRange(0, e.kind === 'folder' ? ev.target.value.length : base.length);
        }}
        onClick={(ev) => ev.stopPropagation()}
        onDoubleClick={(ev) => ev.stopPropagation()}
        onChange={(ev) => {
          setRenaming({ id: e.id, value: ev.target.value });
          sim.attempt('field:rename', 'type', ev.target.value);
        }}
        onKeyDown={(ev) => {
          ev.stopPropagation();
          if (ev.key === 'Enter') {
            ev.preventDefault();
            if (sim.attempt('field:rename', 'key', 'Enter')) commitRename();
          }
          if (ev.key === 'Escape') setRenaming(null);
        }}
        className={cn('w-full border border-[#0067c0] bg-white px-1 outline-none text-[12px]', className, hl('field:rename'))}
      />
    ) : (
      <span className={className}>{e.name}</span>
    );

  const tabTitle = locName(loc);
  const crumbs = trail(loc);
  const hasSel = !!selected;

  return (
    <div ref={rootRef} className="relative outline-none" onKeyDown={onKeyDown} tabIndex={-1}>
      <WinWindow
        titleBar={
          <div className="flex items-end h-full pl-2 gap-1">
            <div className="h-8 mt-auto flex items-center gap-2 pl-3 pr-2 rounded-t-lg bg-white text-xs min-w-[180px] max-w-[240px]">
              <FolderIcon size={16} />
              <span className="flex-1 truncate">{tabTitle}</span>
              <button type="button" aria-label="Fechar separador" className="w-6 h-6 rounded flex items-center justify-center hover:bg-black/5" onClick={() => sim.attempt('tab:close', 'click')}>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <button type="button" aria-label="Adicionar um novo separador" className="mb-1 w-8 h-7 rounded flex items-center justify-center hover:bg-black/5" onClick={() => sim.attempt('tab:new', 'click')}>
              <Plus className="w-4 h-4" />
            </button>
          </div>
        }
      >
        {/* Address row */}
        <div className="flex items-center gap-1 px-2 py-1.5 bg-white border-b border-black/5">
          <button type="button" aria-label="Retroceder" title="Retroceder (Alt+Seta para a esquerda)" disabled={!history.back.length} onClick={() => sim.attempt('nav:back', 'click') && goBack()} className={cn('w-8 h-8 rounded flex items-center justify-center hover:bg-black/5 disabled:opacity-35', hl('nav:back'))}>
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button type="button" aria-label="Avançar" disabled={!history.forward.length} onClick={() => sim.attempt('nav:forward', 'click') && goForward()} className={cn('w-8 h-8 rounded flex items-center justify-center hover:bg-black/5 disabled:opacity-35', hl('nav:forward'))}>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button type="button" aria-label="Subir" disabled={!byId(loc)} onClick={() => sim.attempt('nav:up', 'click') && goUp()} className={cn('w-8 h-8 rounded flex items-center justify-center hover:bg-black/5 disabled:opacity-35', hl('nav:up'))}>
            <ArrowUp className="w-4 h-4" />
          </button>
          <button type="button" aria-label="Atualizar" className="w-8 h-8 rounded flex items-center justify-center hover:bg-black/5">
            <RotateCw className="w-3.5 h-3.5" />
          </button>
          <div className="flex-1 h-8 flex items-center gap-1 px-2 rounded border border-black/10 bg-[#fbfbfb] text-xs min-w-0">
            <span className="flex-shrink-0">{LOCATIONS.find((l) => l.id === crumbs[0])?.icon ?? <Monitor className="w-4 h-4" />}</span>
            {crumbs.map((c) => (
              <span key={c} className="flex items-center gap-1 min-w-0">
                <ChevronRight className="w-3 h-3 text-black/50 flex-shrink-0" />
                <button type="button" className="truncate px-1 rounded hover:bg-black/5" onClick={() => sim.attempt('crumb:' + c, 'click') && navigate(c)}>
                  {locName(c)}
                </button>
              </span>
            ))}
          </div>
          <div className={cn('w-56 h-8 flex items-center gap-2 px-2 rounded border border-black/10 bg-[#fbfbfb]', hl('search'))}>
            <input
              value={search}
              onChange={(ev) => {
                setSearch(ev.target.value);
                sim.attempt('search', 'type', ev.target.value);
              }}
              placeholder={`Pesquisar em ${tabTitle}`}
              className="flex-1 min-w-0 bg-transparent outline-none text-xs placeholder:text-black/50"
            />
            <Search className="w-3.5 h-3.5 text-black/50" />
          </div>
        </div>

        {/* Command bar: icons only, like Windows 11 (names appear on hover). */}
        <div className="flex items-center gap-0.5 px-2 py-1 bg-white border-b border-black/10">
          <button
            type="button"
            onClick={(ev) => {
              if (!sim.attempt('cmd:new', 'click')) return;
              const r = rootRef.current?.getBoundingClientRect();
              const b = (ev.currentTarget as HTMLElement).getBoundingClientRect();
              setMenu({ kind: 'new', at: { x: r ? b.left - r.left : 0, y: r ? b.bottom - r.top + 2 : 0 } });
            }}
            className={cn('h-8 flex items-center gap-1.5 px-2.5 rounded hover:bg-black/5', hl('cmd:new'))}
          >
            <Plus className="w-4 h-4 text-[#0067c0]" /> Novo <ChevronDown className="w-3 h-3" />
          </button>
          <div className="w-px h-5 bg-black/10 mx-1" />
          {[
            { id: 'cut', label: 'Cortar (Ctrl+X)', icon: <Scissors className="w-4 h-4" />, enabled: hasSel },
            { id: 'copy', label: 'Copiar (Ctrl+C)', icon: <Copy className="w-4 h-4" />, enabled: hasSel },
            { id: 'paste', label: 'Colar (Ctrl+V)', icon: <ClipboardPaste className="w-4 h-4" />, enabled: !!clipboard },
            { id: 'rename', label: 'Mudar o nome (F2)', icon: <TextCursorInput className="w-4 h-4" />, enabled: hasSel },
            { id: 'share', label: 'Partilhar', icon: <Share className="w-4 h-4" />, enabled: hasSel },
            { id: 'delete', label: 'Eliminar (Delete)', icon: <Trash2 className="w-4 h-4" />, enabled: hasSel },
          ].map((b) => (
            <button key={b.id} type="button" title={b.label} aria-label={b.label} disabled={!b.enabled} onClick={() => sim.attempt('cmd:' + b.id, 'click') && run(b.id, selected)} className={cn('w-8 h-8 rounded flex items-center justify-center hover:bg-black/5 disabled:opacity-35 disabled:hover:bg-transparent', hl('cmd:' + b.id))}>
              {b.icon}
            </button>
          ))}
          <div className="w-px h-5 bg-black/10 mx-1" />
          <button type="button" className="h-8 flex items-center gap-1.5 px-2.5 rounded hover:bg-black/5">
            <ArrowUpDown className="w-4 h-4" /> Ordenar <ChevronDown className="w-3 h-3" />
          </button>
          <button type="button" className="h-8 flex items-center gap-1.5 px-2.5 rounded hover:bg-black/5">
            <LayoutGrid className="w-4 h-4" /> Ver <ChevronDown className="w-3 h-3" />
          </button>
          <button type="button" aria-label="Ver mais" title="Ver mais" className="w-8 h-8 rounded flex items-center justify-center hover:bg-black/5">
            <MoreHorizontal className="w-4 h-4" />
          </button>
          <div className="flex-1" />
          <button type="button" className="h-8 flex items-center gap-1.5 px-2.5 rounded hover:bg-black/5">
            <PanelRight className="w-4 h-4" /> Detalhes
          </button>
        </div>

        <div className="flex h-[400px] bg-white">
          {/* Navigation pane */}
          <nav className="w-52 flex-shrink-0 overflow-y-auto py-2 px-1 border-r border-black/5">
            <button type="button" onClick={() => sim.attempt('nav:home', 'click')} className={cn('w-full h-8 flex items-center gap-2 px-2 rounded text-left hover:bg-black/5', hl('nav:home'))}>
              <Home className="w-4 h-4 text-[#0067c0]" /> Página Inicial
            </button>
            <button type="button" onClick={() => sim.attempt('nav:gallery', 'click')} className={cn('w-full h-8 flex items-center gap-2 px-2 rounded text-left hover:bg-black/5', hl('nav:gallery'))}>
              <Images className="w-4 h-4 text-sky-600" /> Galeria
            </button>
            <div className="my-2 mx-2 border-t border-black/10" />
            {LOCATIONS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => sim.attempt('nav:' + l.id, 'click') && navigate(l.id)}
                onDragOver={allowDrop}
                onDrop={(ev) => dropOn(ev, 'nav:' + l.id, l.id)}
                className={cn('group w-full h-8 flex items-center gap-2 px-2 rounded text-left hover:bg-black/5', loc === l.id && 'bg-black/[0.06]', hl('nav:' + l.id))}
              >
                {l.icon}
                <span className="flex-1 truncate">{l.name}</span>
                <Pin className="w-3 h-3 text-black/40 rotate-45" />
              </button>
            ))}
            <div className="my-2 mx-2 border-t border-black/10" />
            <button type="button" onClick={() => sim.attempt('nav:thispc', 'click')} className={cn('w-full h-8 flex items-center gap-2 px-2 rounded text-left hover:bg-black/5', hl('nav:thispc'))}>
              <ChevronRight className="w-3 h-3 text-black/50 -ml-1" />
              <HardDrive className="w-4 h-4 text-slate-600" /> Este PC
            </button>
            <button type="button" onClick={() => sim.attempt('nav:network', 'click')} className={cn('w-full h-8 flex items-center gap-2 px-2 rounded text-left hover:bg-black/5', hl('nav:network'))}>
              <ChevronRight className="w-3 h-3 text-black/50 -ml-1" />
              <Network className="w-4 h-4 text-slate-600" /> Rede
            </button>
          </nav>

          {/* Content */}
          <div
            className={cn('flex-1 overflow-y-auto', hl('background'))}
            onClick={() => {
              if (renaming) commitRename();
              setSelected(null);
            }}
            onContextMenu={openBackgroundMenu}
          >
            {visible.length === 0 ? (
              <p className="text-center text-black/50 mt-16">{search ? 'Nenhum item corresponde à sua pesquisa.' : 'Esta pasta está vazia.'}</p>
            ) : largeIcons ? (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(112px,1fr))] gap-1 p-2">
                {visible.map((e, i) => (
                  <div
                    key={e.id}
                    draggable={!renaming}
                    onDragStart={(ev) => onDragStart(ev, e)}
                    onDragOver={e.kind === 'folder' ? allowDrop : undefined}
                    onDrop={e.kind === 'folder' ? (ev) => dropOn(ev, 'item:' + e.id, e.id) : undefined}
                    onClick={(ev) => selectItem(ev, e)}
                    onDoubleClick={() => dblItem(e)}
                    onContextMenu={(ev) => openItemMenu(ev, e)}
                    className={cn(
                      'flex flex-col items-center gap-1 p-2 rounded border border-transparent cursor-default',
                      selected === e.id ? 'bg-[#cce8ff] border-[#99d1ff]' : 'hover:bg-[#e5f3ff]',
                      clipboard?.mode === 'cut' && clipboard.id === e.id && 'opacity-50',
                      hl('item:' + e.id),
                    )}
                  >
                    <FileIcon kind={e.kind} size={72} seed={i} />
                    {nameOrEditor(e, 'text-center text-[12px] leading-tight break-words w-full line-clamp-2')}
                  </div>
                ))}
              </div>
            ) : (
              <table className="w-full text-[12px]">
                <thead>
                  <tr className="text-left text-black/60">
                    <th className="font-normal px-3 py-1.5 w-[44%]">Nome</th>
                    <th className="font-normal px-3 py-1.5">Data de modificação</th>
                    <th className="font-normal px-3 py-1.5">Tipo</th>
                    <th className="font-normal px-3 py-1.5 text-right">Tamanho</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((e, i) => (
                    <tr
                      key={e.id}
                      draggable={!renaming}
                      onDragStart={(ev) => onDragStart(ev, e)}
                      onDragOver={e.kind === 'folder' ? allowDrop : undefined}
                      onDrop={e.kind === 'folder' ? (ev) => dropOn(ev, 'item:' + e.id, e.id) : undefined}
                      onClick={(ev) => selectItem(ev, e)}
                      onDoubleClick={() => dblItem(e)}
                      onContextMenu={(ev) => openItemMenu(ev, e)}
                      className={cn(
                        'cursor-default',
                        selected === e.id ? 'bg-[#cce8ff]' : 'hover:bg-[#e5f3ff]',
                        clipboard?.mode === 'cut' && clipboard.id === e.id && 'opacity-50',
                        hl('item:' + e.id),
                      )}
                    >
                      <td className="px-3 py-1">
                        <div className="flex items-center gap-2">
                          <FileIcon kind={e.kind} size={18} seed={i} />
                          {nameOrEditor(e, 'truncate')}
                        </div>
                      </td>
                      <td className="px-3 py-1 text-black/60">{e.modified}</td>
                      <td className="px-3 py-1 text-black/60">{FILE_TYPE_LABEL[e.kind]}</td>
                      <td className="px-3 py-1 text-black/60 text-right">{e.size ?? ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Status bar */}
        <div className="h-7 flex items-center gap-4 px-3 bg-white border-t border-black/5 text-[12px] text-black/70">
          <span>{visible.length} {visible.length === 1 ? 'item' : 'itens'}</span>
          {selected && byId(selected) && (
            <span>
              1 item selecionado{byId(selected)?.size ? `  ${byId(selected)?.size}` : ''}
            </span>
          )}
          <div className="flex-1" />
          <List className={cn('w-4 h-4', !largeIcons && 'text-[#0067c0]')} />
          <LayoutGrid className={cn('w-4 h-4', largeIcons && 'text-[#0067c0]')} />
        </div>
      </WinWindow>

      {menu?.kind === 'item' && byId(menu.id) && (
        <ContextMenu
          at={menu.at}
          quick={quickFor(true)}
          items={itemMenu(byId(menu.id)!)}
          onClose={() => setMenu(null)}
          onSelect={(action) => {
            setMenu(null);
            run(action, menu.id);
          }}
        />
      )}
      {menu?.kind === 'background' && (
        <ContextMenu
          at={menu.at}
          quick={quickFor(false)}
          items={backgroundMenu}
          onClose={() => setMenu(null)}
          onSelect={(action) => {
            setMenu(null);
            run(action, null);
          }}
        />
      )}
      {menu?.kind === 'new' && (
        <ContextMenu
          at={menu.at}
          idPrefix="cmd:"
          items={NEW_SUBMENU}
          onClose={() => setMenu(null)}
          onSelect={(action) => {
            setMenu(null);
            run(action, null);
          }}
        />
      )}
    </div>
  );
}
