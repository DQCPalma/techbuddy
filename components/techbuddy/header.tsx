'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { GlossaryDrawer } from './glossary-drawer';
import { ThemeToggle } from '@/components/theme-toggle';
import { GraduationCap, Search } from 'lucide-react';

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">TechBuddy</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/perguntas"
            aria-label="Perguntas"
            aria-current={pathname === '/perguntas' ? 'page' : undefined}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-2.5 text-sm font-medium hover:bg-accent sm:px-3 aria-[current=page]:border-primary aria-[current=page]:text-primary"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">Perguntas</span>
          </Link>
          <GlossaryDrawer />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
