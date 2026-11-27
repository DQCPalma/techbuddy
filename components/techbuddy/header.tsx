'use client';

import Link from 'next/link';
import { GlossaryDrawer } from './glossary-drawer';
import { ThemeToggle } from '@/components/theme-toggle';
import { GraduationCap } from 'lucide-react';

export function Header() {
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
          <GlossaryDrawer />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
