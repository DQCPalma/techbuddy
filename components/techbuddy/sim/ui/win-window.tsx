'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { HIGHLIGHT } from './highlight';

/**
 * Windows 11 desktop window: rounded frame, title bar and the three caption
 * buttons (Minimizar, Maximizar, Fechar), with real hover colours.
 *
 * Pass `titleBar` to put custom content in the title bar (e.g. File Explorer
 * tabs, the Office search box). Otherwise `icon` + `title` are shown.
 * Caption buttons report `win:minimize`, `win:maximize` and `win:close`.
 */
export function WinWindow({
  title,
  icon,
  titleBar,
  titleBarClassName,
  className,
  children,
}: {
  title?: string;
  icon?: ReactNode;
  titleBar?: ReactNode;
  titleBarClassName?: string;
  className?: string;
  children: ReactNode;
}) {
  const sim = useSim();
  const caption = (id: string, label: string, glyph: ReactNode, close = false) => (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => sim.attempt(id, 'click')}
      className={cn(
        'w-[46px] h-full flex items-center justify-center text-[#1a1a1a] transition-colors',
        close ? 'hover:bg-[#c42b1c] hover:text-white' : 'hover:bg-black/[0.06]',
        sim.isActive(id) && HIGHLIGHT,
      )}
    >
      {glyph}
    </button>
  );

  return (
    <div
      className={cn(
        'rounded-lg overflow-hidden border border-black/15 shadow-[0_8px_32px_rgba(0,0,0,0.18)] bg-white text-[#1a1a1a] select-none',
        "font-['Segoe_UI_Variable','Segoe_UI',system-ui,sans-serif] text-[13px]",
        className,
      )}
    >
      <div className={cn('h-10 flex items-stretch bg-[#f3f3f3]', titleBarClassName)}>
        <div className="flex-1 min-w-0 flex items-center">
          {titleBar ?? (
            <div className="flex items-center gap-2 px-3 min-w-0">
              {icon && <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">{icon}</span>}
              {title && <span className="text-xs truncate">{title}</span>}
            </div>
          )}
        </div>
        <div className="flex items-stretch flex-shrink-0">
          {caption(
            'win:minimize',
            'Minimizar',
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
              <path d="M0 5h10" stroke="currentColor" strokeWidth="1" />
            </svg>,
          )}
          {caption(
            'win:maximize',
            'Maximizar',
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
              <rect x="0.5" y="0.5" width="9" height="9" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1" />
            </svg>,
          )}
          {caption(
            'win:close',
            'Fechar',
            <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
              <path d="M0 0l10 10M10 0L0 10" stroke="currentColor" strokeWidth="1" />
            </svg>,
            true,
          )}
        </div>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
