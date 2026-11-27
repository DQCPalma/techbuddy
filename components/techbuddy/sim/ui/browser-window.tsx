'use client';

import type { ReactNode } from 'react';
import { ArrowLeft, ArrowRight, RotateCw, Star, Plus, X, EllipsisVertical, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { WinWindow } from './win-window';
import { HIGHLIGHT } from './highlight';

export interface BrowserTab {
  title: string;
  /** Favicon: an <AppLogo/>, an <img/> or any small node. */
  icon?: ReactNode;
}

/**
 * Google Chrome on Windows 11 (current design): tab strip in the title bar,
 * toolbar with back/forward/reload, the address bar ("omnibox"), bookmark
 * star, profile avatar and the ⋮ menu. Web apps (Facebook, Instagram,
 * Google Keep, ChatGPT...) render their page as `children`.
 *
 * Reported targets: `browser:tab:<index>`, `browser:tab-close:<index>`,
 * `browser:newtab`, `browser:back`, `browser:forward`, `browser:reload`,
 * `browser:address` (click), `browser:star`, `browser:profile`, `browser:menu`.
 * Surfaces that need a typeable address bar pass `addressBar`.
 */
export function BrowserWindow({
  tabs,
  activeTab = 0,
  url,
  addressBar,
  initials,
  starred = false,
  canGoBack = true,
  canGoForward = false,
  onBack,
  onForward,
  onReload,
  onTab,
  onNewTab,
  onCloseTab,
  onStar,
  onMenu,
  children,
}: {
  tabs: BrowserTab[];
  activeTab?: number;
  /** Shown in the address bar, without "https://", like Chrome does. */
  url: string;
  addressBar?: ReactNode;
  initials?: string;
  starred?: boolean;
  canGoBack?: boolean;
  canGoForward?: boolean;
  onBack?: () => void;
  onForward?: () => void;
  onReload?: () => void;
  onTab?: (index: number) => void;
  onNewTab?: () => void;
  onCloseTab?: (index: number) => void;
  onStar?: () => void;
  onMenu?: () => void;
  children: ReactNode;
}) {
  const sim = useSim();
  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const act = (id: string, fn?: () => void) => () => {
    if (sim.attempt(id, 'click')) fn?.();
  };
  const toolBtn = 'w-8 h-8 rounded-full flex items-center justify-center hover:bg-black/[0.06] disabled:opacity-35 disabled:hover:bg-transparent';

  return (
    <WinWindow
      titleBarClassName="bg-[#dfe3e8]"
      titleBar={
        <div className="flex items-end h-full pl-2 gap-0.5 min-w-0">
          <button type="button" aria-label="Pesquisar separadores" className="mb-1.5 w-7 h-7 rounded-md flex items-center justify-center hover:bg-black/[0.06]">
            <ChevronDown className="w-4 h-4" />
          </button>
          {tabs.map((t, i) => (
            <div
              key={i}
              onClick={act(`browser:tab:${i}`, () => onTab?.(i))}
              className={cn(
                'group h-8 mt-auto flex items-center gap-2 pl-3 pr-1.5 rounded-t-lg text-xs w-[200px] min-w-0 cursor-default',
                i === activeTab ? 'bg-white' : 'hover:bg-white/50',
                hl(`browser:tab:${i}`),
              )}
            >
              <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">{t.icon}</span>
              <span className="flex-1 truncate">{t.title}</span>
              <button
                type="button"
                aria-label="Fechar separador"
                onClick={(e) => {
                  e.stopPropagation();
                  if (sim.attempt(`browser:tab-close:${i}`, 'click')) onCloseTab?.(i);
                }}
                className={cn('w-5 h-5 rounded-full flex items-center justify-center hover:bg-black/10', hl(`browser:tab-close:${i}`))}
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
          <button type="button" aria-label="Novo separador" onClick={act('browser:newtab', onNewTab)} className={cn('mb-1 w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/[0.06]', hl('browser:newtab'))}>
            <Plus className="w-4 h-4" />
          </button>
        </div>
      }
    >
      {/* Toolbar */}
      <div className="h-11 flex items-center gap-1 px-2 bg-white border-b border-black/10">
        <button type="button" aria-label="Clique para retroceder" disabled={!canGoBack} onClick={act('browser:back', onBack)} className={cn(toolBtn, hl('browser:back'))}>
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button type="button" aria-label="Clique para avançar" disabled={!canGoForward} onClick={act('browser:forward', onForward)} className={cn(toolBtn, hl('browser:forward'))}>
          <ArrowRight className="w-4 h-4" />
        </button>
        <button type="button" aria-label="Atualizar esta página" onClick={act('browser:reload', onReload)} className={cn(toolBtn, hl('browser:reload'))}>
          <RotateCw className="w-4 h-4" />
        </button>
        <div className={cn('flex-1 h-9 flex items-center gap-2 pl-2 pr-1 rounded-full bg-[#eef1f5] min-w-0', hl('browser:address'))}>
          <span className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/[0.06] flex-shrink-0" title="Ver informações do site">
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </span>
          {addressBar ?? (
            <button type="button" onClick={() => sim.attempt('browser:address', 'click')} className="flex-1 text-left text-sm truncate">
              {url}
            </button>
          )}
          <button type="button" aria-label="Marcar este separador" title="Marcar este separador" onClick={act('browser:star', onStar)} className={cn('w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/[0.06] flex-shrink-0', hl('browser:star'))}>
            <Star className={cn('w-4 h-4', starred && 'fill-[#1a73e8] text-[#1a73e8]')} />
          </button>
        </div>
        <button type="button" aria-label="Perfil" onClick={act('browser:profile')} className={cn('w-8 h-8 rounded-full flex items-center justify-center', hl('browser:profile'))}>
          <span className="w-7 h-7 rounded-full bg-[#1a73e8] text-white text-[11px] font-semibold flex items-center justify-center">{initials || '🙂'}</span>
        </button>
        <button type="button" aria-label="Personalizar e controlar o Google Chrome" onClick={act('browser:menu', onMenu)} className={cn(toolBtn, hl('browser:menu'))}>
          <EllipsisVertical className="w-4 h-4" />
        </button>
      </div>
      {/* Page */}
      <div className="relative bg-white">{children}</div>
    </WinWindow>
  );
}
