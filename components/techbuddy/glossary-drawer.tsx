'use client';

import { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { BookOpen, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  category: string | null;
}

export function GlossaryDrawer() {
  const [terms, setTerms] = useState<GlossaryTerm[]>([]);
  const [search, setSearch] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (open && terms.length === 0) {
      fetch('/api/glossary')
        .then((r) => r.json())
        .then((data: any) => setTerms(data ?? []))
        .catch(() => {});
    }
  }, [open, terms.length]);

  const filtered = (terms ?? []).filter(
    (t: GlossaryTerm) =>
      t?.term?.toLowerCase()?.includes(search?.toLowerCase() ?? '') ||
      t?.definition?.toLowerCase()?.includes(search?.toLowerCase() ?? '')
  );

  const categories = [...new Set((filtered ?? []).map((t: GlossaryTerm) => t?.category ?? 'Geral'))];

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
                  .filter((t: GlossaryTerm) => (t?.category ?? 'Geral') === cat)
                  .map((t: GlossaryTerm) => (
                    <div key={t.id} className="bg-muted/50 rounded-lg p-3">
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
