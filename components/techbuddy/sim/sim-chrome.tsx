'use client';

import { ReactNode } from 'react';
import { Minus, Square, X } from 'lucide-react';

interface SimChromeProps {
  appName: string;
  icon: ReactNode;
  accent?: string; // tailwind gradient/bg classes for the title bar accent dot
  fullName: string;
  initials: string;
  showAccount?: boolean;
  children: ReactNode;
}

// Realistic desktop-app window frame (Windows 11 style) used by every
// simulation surface. Shows the learner "logged in" with their own name.
export function SimChrome({ appName, icon, fullName, initials, showAccount = true, children }: SimChromeProps) {
  return (
    <div className="rounded-xl overflow-hidden border border-black/10 dark:border-white/10 shadow-2xl bg-white dark:bg-slate-900 select-none">
      {/* Title bar */}
      <div className="h-10 px-3 flex items-center justify-between bg-slate-100 dark:bg-slate-800 border-b border-black/5 dark:border-white/5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-5 h-5 flex items-center justify-center text-[13px]">{icon}</span>
          <span className="text-xs font-medium text-slate-600 dark:text-slate-300 truncate">{appName}</span>
        </div>
        <div className="flex items-center gap-3">
          {showAccount && fullName && (
            <div className="hidden sm:flex items-center gap-2 pr-2">
              <span className="text-[11px] text-slate-500 dark:text-slate-400 max-w-[140px] truncate">{fullName}</span>
              <span className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-white text-[10px] font-bold flex items-center justify-center">
                {initials || '🙂'}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2 text-slate-400">
            <Minus className="w-3.5 h-3.5" />
            <Square className="w-3 h-3" />
            <X className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
      {/* App body */}
      <div className="relative">{children}</div>
    </div>
  );
}
