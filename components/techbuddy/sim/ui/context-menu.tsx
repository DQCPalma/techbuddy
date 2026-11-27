'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { HIGHLIGHT } from './highlight';

export interface MenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Shown greyed on the right, e.g. "Ctrl+C". */
  shortcut?: string;
  submenu?: MenuItem[];
  /** Draw a divider line above this item. */
  separatorBefore?: boolean;
  disabled?: boolean;
}

/** Icon-only buttons in the top row of the Windows 11 menu (Cortar, Copiar…). */
export interface QuickAction {
  id: string;
  label: string;
  icon: ReactNode;
  disabled?: boolean;
}

export interface MenuPosition {
  x: number;
  y: number;
  /** Open submenus to the left (no room on the right). */
  subLeft?: boolean;
}

const MENU_W = 264;
const ITEM_H = 32;

/**
 * Position for a menu opened at the mouse pointer, relative to `container`
 * (the surface's `relative` element), flipped so it stays inside it.
 */
export function menuPositionFromEvent(e: { clientX: number; clientY: number }, container: HTMLElement | null, rows: number): MenuPosition {
  if (!container) return { x: 0, y: 0 };
  const r = container.getBoundingClientRect();
  const h = rows * ITEM_H + 16;
  let x = e.clientX - r.left;
  let y = e.clientY - r.top;
  if (x + MENU_W > r.width) x = Math.max(4, x - MENU_W);
  if (y + h > r.height) y = Math.max(4, r.height - h - 4);
  return { x, y, subLeft: x + MENU_W * 2 > r.width };
}

/** Rows a menu will take, for `menuPositionFromEvent`. */
export function menuRows(items: MenuItem[], quick?: QuickAction[]): number {
  return items.length + (quick?.length ? 1.5 : 0) + items.filter((i) => i.separatorBefore).length * 0.3;
}

/**
 * Windows 11 context menu (the menu of the right mouse button).
 *
 * Each choice is reported to the simulation as `${idPrefix}${id}` with action
 * 'click'. `onSelect` only runs when the simulation accepts it; a wrong choice
 * leaves the menu open so the learner can try again, like a hesitant user
 * would. Submenus open on hover or click and are not steps themselves:
 * target the final item (e.g. `ctx:new/folder`).
 */
export function ContextMenu({
  at,
  items,
  quick,
  onSelect,
  onClose,
  idPrefix = 'ctx:',
}: {
  at: MenuPosition;
  items: MenuItem[];
  quick?: QuickAction[];
  onSelect: (id: string) => void;
  onClose: () => void;
  idPrefix?: string;
}) {
  const sim = useSim();
  const ref = useRef<HTMLDivElement>(null);

  // Close on a press outside the menu, or on Escape. The press still reaches
  // what was clicked, so a right-click elsewhere opens a new menu right away.
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('pointerdown', onDown, true);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown, true);
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const choose = (id: string) => {
    if (sim.attempt(idPrefix + id, 'click')) onSelect(id);
  };

  return (
    <div
      ref={ref}
      role="menu"
      onContextMenu={(e) => e.preventDefault()}
      style={{ left: at.x, top: at.y, width: MENU_W }}
      className="absolute z-50 rounded-lg border border-black/10 bg-[#f9f9f9] p-1 shadow-[0_8px_24px_rgba(0,0,0,0.18)] text-[13px] text-[#1a1a1a]"
    >
      {quick && quick.length > 0 && (
        <>
          <div className="flex items-center gap-0.5 px-0.5 pb-1">
            {quick.map((q) => (
              <div key={q.id} className="relative group">
                <button
                  type="button"
                  role="menuitem"
                  aria-label={q.label}
                  disabled={q.disabled}
                  onClick={() => choose(q.id)}
                  className={cn(
                    'w-9 h-9 flex items-center justify-center rounded-md hover:bg-black/[0.06] disabled:opacity-35 disabled:hover:bg-transparent',
                    sim.isActive(idPrefix + q.id) && HIGHLIGHT,
                  )}
                >
                  {q.icon}
                </button>
                {/* Windows shows the name in a tooltip after a short pause. */}
                <span className="pointer-events-none absolute left-1/2 top-full z-10 mt-1 -translate-x-1/2 whitespace-nowrap rounded border border-black/10 bg-white px-2 py-0.5 text-xs shadow opacity-0 transition-opacity delay-0 group-hover:opacity-100 group-hover:delay-500">
                  {q.label}
                </span>
              </div>
            ))}
          </div>
          <div className="mx-1 mb-1 border-t border-black/10" />
        </>
      )}
      <MenuList items={items} choose={choose} idPrefix={idPrefix} subLeft={!!at.subLeft} />
    </div>
  );
}

function MenuList({ items, choose, idPrefix, subLeft }: { items: MenuItem[]; choose: (id: string) => void; idPrefix: string; subLeft: boolean }) {
  const sim = useSim();
  const [openSub, setOpenSub] = useState<string | null>(null);
  const containsActive = (it: MenuItem): boolean => sim.isActive(idPrefix + it.id) || !!it.submenu?.some(containsActive);

  return (
    <div className="flex flex-col">
      {items.map((it) => (
        <div key={it.id} className="relative" onMouseEnter={() => setOpenSub(it.submenu ? it.id : null)}>
          {it.separatorBefore && <div className="mx-1 my-1 border-t border-black/10" />}
          <button
            type="button"
            role="menuitem"
            disabled={it.disabled}
            onClick={() => (it.submenu ? setOpenSub(it.id) : choose(it.id))}
            className={cn(
              'w-full h-8 flex items-center gap-3 px-3 rounded-md text-left hover:bg-black/[0.06] disabled:opacity-40 disabled:hover:bg-transparent',
              openSub === it.id && 'bg-black/[0.06]',
              containsActive(it) && HIGHLIGHT,
            )}
          >
            <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">{it.icon}</span>
            <span className="flex-1 truncate">{it.label}</span>
            {it.shortcut && <span className="text-xs text-black/50">{it.shortcut}</span>}
            {it.submenu && <ChevronRight className="w-3.5 h-3.5 text-black/60" />}
          </button>
          {it.submenu && openSub === it.id && (
            <div
              role="menu"
              style={{ width: MENU_W - 24 }}
              className={cn('absolute top-0 z-50 rounded-lg', subLeft ? 'right-full mr-0.5' : 'left-full ml-0.5')}
            >
              <div className="rounded-lg border border-black/10 bg-[#f9f9f9] p-1 shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
                <MenuList items={it.submenu} choose={choose} idPrefix={idPrefix} subLeft={subLeft} />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
