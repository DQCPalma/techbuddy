'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import { FileSpreadsheet, Save, Sigma, Euro, Bold as BoldIcon, Check } from 'lucide-react';

// A small spreadsheet. Click a cell to select it, then type to enter a value.
// The AutoSum button fills the selected cell with the sum of the column above.

const COLS = ['A', 'B', 'C'];
const ROWS = [1, 2, 3, 4, 5];

export function ExcelSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [cells, setCells] = useState<Record<string, string>>(() => ({ ...(data.cells ?? {}) }));
  const [selected, setSelected] = useState<string | null>(data.selected ?? null);
  const [saved, setSaved] = useState(false);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const setCell = (id: string, val: string) => setCells((p) => ({ ...p, [id]: val }));

  const autoSum = () => {
    if (!selected) return;
    const col = selected[0];
    const row = parseInt(selected.slice(1), 10);
    let total = 0;
    for (let r = 1; r < row; r++) {
      const v = parseFloat((cells[col + r] ?? '').replace(',', '.'));
      if (!isNaN(v)) total += v;
    }
    setCell(selected, String(total));
  };

  return (
    <SimChrome appName="Livro1 — Excel" icon={<FileSpreadsheet className="w-4 h-4 text-green-600" />} fullName={fullName} initials={initials}>
      <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100">
        {/* Ribbon */}
        <div className="flex items-center gap-1 px-3 py-2 bg-green-700 text-white flex-wrap">
          <button onClick={() => click('btn:save', () => setSaved(true))} className={cn('p-2 rounded-md hover:bg-white/15', act('btn:save') && ring)} title="Guardar"><Save className="w-4 h-4" /></button>
          <button onClick={() => { if (!selected) { sim.attempt('btn:sum', 'click'); return; } click('btn:sum', autoSum); }} className={cn('inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md hover:bg-white/15 text-sm font-medium', act('btn:sum') && ring)} title="Soma automática"><Sigma className="w-4 h-4" /> Soma</button>
          <button onClick={() => click('btn:currency', () => { if (selected && cells[selected]) setCell(selected, cells[selected].replace(/\s?€?$/, '') + ' €'); })} className={cn('p-2 rounded-md hover:bg-white/15', act('btn:currency') && ring)} title="Formato euro"><Euro className="w-4 h-4" /></button>
          <button className="p-2 rounded-md hover:bg-white/15" title="Negrito"><BoldIcon className="w-4 h-4" /></button>
          {saved && <span className="ml-auto inline-flex items-center gap-1 text-xs"><Check className="w-3.5 h-3.5" /> Guardado</span>}
        </div>

        {/* Formula bar */}
        <div className="flex items-center gap-2 px-3 py-1.5 border-b border-slate-200 dark:border-slate-700 text-xs">
          <span className="w-12 text-center font-mono bg-slate-100 dark:bg-slate-800 rounded px-1 py-0.5">{selected ?? ''}</span>
          <span className="text-slate-400">fx</span>
          <span className="flex-1 truncate">{selected ? (cells[selected] ?? '') : ''}</span>
        </div>

        {/* Grid */}
        <div className="p-4 h-[360px] overflow-auto">
          <table className="border-collapse">
            <thead>
              <tr>
                <th className="w-10 h-7 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700" />
                {COLS.map((c) => <th key={c} className="w-28 h-7 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold">{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r}>
                  <td className="w-10 h-9 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-center font-semibold">{r}</td>
                  {COLS.map((c) => {
                    const id = c + r;
                    const isSel = selected === id;
                    return (
                      <td key={id} className={cn('w-28 h-9 border border-slate-200 dark:border-slate-700 p-0', isSel && 'outline outline-2 outline-green-600', act('cell:' + id) && ring)}>
                        {isSel ? (
                          <input
                            autoFocus
                            value={cells[id] ?? ''}
                            onChange={(e) => { setCell(id, e.target.value); sim.attempt('cell:' + id, 'type', e.target.value); }}
                            className="w-full h-full px-1.5 text-sm outline-none bg-white dark:bg-slate-900"
                          />
                        ) : (
                          <button onClick={() => { sim.attempt('cell:' + id, 'click'); setSelected(id); }} className="w-full h-full px-1.5 text-sm text-left truncate">{cells[id] ?? ''}</button>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </SimChrome>
  );
}
