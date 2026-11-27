'use client';

import { useState } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { BookOpen, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { GLOSSARY } from '@/content/glossary';

const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const SORTED = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, 'pt'));

export function GlossaryDrawer() {
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);

  const q = normalize(search);
  const filtered = SORTED.filter((t) => normalize(t.term).includes(q) || normalize(t.definition).includes(q));
  const categories = [...new Set(filtered.map((t) => t.category))];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors text-sm font-medium">
          <BookOpen className="w-4 h-4" />
          Glossário
        </button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="text-xl font-display">📖 Glossário Digital</SheetTitle>
        </SheetHeader>
        <div className="mt-4 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Pesquisar termo..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="mt-6 space-y-6">
          {categories.map((cat: string) => (
            <div key={cat}>
              <h4 className="text-sm font-bold text-primary uppercase tracking-wide mb-2">{cat}</h4>
              <div className="space-y-3">
                {filtered
                  .filter((t) => t.category === cat)
                  .map((t) => (
                    <div key={t.term} className="bg-muted/50 rounded-lg p-3">
                      <p className="font-bold text-foreground">{t.term}</p>
                      <p className="text-sm text-muted-foreground mt-1">{t.definition}</p>
                    </div>
                  ))}
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground py-8">Nenhum termo encontrado.</p>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
