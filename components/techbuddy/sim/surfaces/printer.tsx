'use client';

import { useState } from 'react';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { cn } from '@/lib/utils';
import type { SurfaceProps } from '@/lib/sim/types';
import { SimChrome } from '../sim-chrome';
import { useSim } from '../sim-context';
import { HIGHLIGHT } from '../ui/highlight';
import { OfficeFile } from '../ui/office-file';
import { WordPrint } from '../ui/word-print';

export function PrinterSurface({ fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const [view, setView] = useState<'document' | 'file' | 'print'>('document');
  const letter = (
    <>
      <p className="mb-2 font-semibold">Carta para a Segurança Social</p>
      <p>Exma. Senhora,</p>
      <p className="my-4">Venho por este meio solicitar a atualização dos meus dados pessoais.</p>
      <p>Com os melhores cumprimentos,<br />{fullName || 'O/A requerente'}</p>
    </>
  );

  return (
    <SimChrome appName="Carta.docx — Word" icon={<AppLogo app="word" alt="" className="size-4" />} fullName={fullName} initials={initials}>
      {view === 'file' && <OfficeFile onBack={() => setView('document')} onPrint={() => setView('print')} />}
      {view === 'print' && <WordPrint onBack={() => setView('document')}>{letter}</WordPrint>}
      {view === 'document' && (
        <div className="bg-slate-100 text-slate-800">
          <div className="flex items-center gap-4 border-b border-slate-200 bg-white px-3 py-1">
            <button type="button" onClick={() => { if (sim.attempt('menu:file', 'click')) setView('file'); }} className={cn('rounded px-2 py-1.5 font-medium hover:bg-slate-100', sim.isActive('menu:file') && HIGHLIGHT)}>Ficheiro</button>
            <span className="border-b-2 border-blue-700 px-2 py-1 font-semibold text-blue-800">Base</span>
          </div>
          <div className="min-h-[340px] p-5">
            <div className="mx-auto max-w-xl rounded-sm bg-white p-8 leading-relaxed shadow-md">{letter}</div>
          </div>
        </div>
      )}
    </SimChrome>
  );
}
