'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Sigma } from 'lucide-react';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { cn } from '@/lib/utils';
import type { SurfaceProps } from '@/lib/sim/types';
import { SimChrome } from '../sim-chrome';
import { useSim } from '../sim-context';
import { HIGHLIGHT } from '../ui/highlight';
import { OfficeFile } from '../ui/office-file';

const COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F'];
const ROWS = [1, 2, 3, 4, 5, 6, 7, 8];
const euro = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' });

export function ExcelSurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const [cells, setCells] = useState<Record<string, string>>(scenario.data?.cells ?? {});
  const [formulas, setFormulas] = useState<Record<string, string>>({});
  const [currencyCells, setCurrencyCells] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(scenario.data?.selected ?? null);
  const [draft, setDraft] = useState<string | null>(null);
  const [fileOpen, setFileOpen] = useState(false);
  const [formatsOpen, setFormatsOpen] = useState(false);
  const editorRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const editor = editorRef.current;
    if (editor) editor.focus({ preventScroll: true });
  }, [selected]);

  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const tool = 'inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2 py-1 hover:bg-slate-100';
  const value = selected ? draft ?? formulas[selected] ?? cells[selected] ?? '' : '';
  const formatted = selected && currencyCells.includes(selected);

  function selectCell(id: string) {
    if (sim.attempt('cell:' + id, 'click')) {
      setDraft(null);
      setSelected(id);
    }
  }

  function prepareSum() {
    if (!selected || !sim.attempt('btn:sum', 'click')) return;
    const column = selected[0];
    const row = Number(selected.slice(1));
    let start = row - 1;
    while (start > 1 && cells[column + (start - 1)]) start--;
    setDraft(`=SOMA(${column}${start}:${column}${row - 1})`);
    editorRef.current?.focus();
  }

  function commit(id: string) {
    if (draft === null || !sim.attempt('cell:' + id, 'key', 'Enter')) return;
    const formula = draft.match(/^=SOMA\(([A-F])(\d+):\1(\d+)\)$/i);
    let result = draft;
    if (formula) {
      const [, column, first, last] = formula;
      let total = 0;
      for (let row = Number(first); row <= Number(last); row++) {
        total += Number((cells[column + row] ?? '').replace(',', '.')) || 0;
      }
      result = String(total);
    }
    setCells((previous) => ({ ...previous, [id]: result }));
    setFormulas((previous) => ({ ...previous, [id]: formula ? draft : '' }));
    setDraft(null);
    const next = id[0] + (Number(id.slice(1)) + 1);
    setSelected(next);
  }

  return (
    <SimChrome appName="Livro1 — Excel" icon={<AppLogo app="excel" alt="" className="size-4" />} fullName={fullName} initials={initials}>
      {fileOpen ? <OfficeFile onBack={() => setFileOpen(false)} /> : (
        <div className="bg-white text-slate-800">
          <div className="flex items-center gap-4 border-b border-slate-200 px-3 py-1">
            <button type="button" onClick={() => { if (sim.attempt('menu:file', 'click')) setFileOpen(true); }} className={cn('rounded px-2 py-1.5 font-medium hover:bg-slate-100', hl('menu:file'))}>Ficheiro</button>
            <span className="border-b-2 border-emerald-700 px-2 py-1 font-semibold text-emerald-800">Base</span>
          </div>
          <div className="flex gap-4 border-b border-slate-200 bg-slate-50 px-3 py-2">
            <div className="relative flex flex-col items-center gap-1 border-r border-slate-200 pr-4">
              <button type="button" aria-expanded={formatsOpen} onClick={() => { if (sim.attempt('btn:number-format', 'click')) setFormatsOpen(!formatsOpen); }} className={cn(tool, hl('btn:number-format'))}>
                {formatted ? 'Moeda' : 'Geral'} <ChevronDown className="size-3" />
              </button>
              {formatsOpen && (
                <div className="absolute left-0 top-8 z-20 w-32 space-y-1 rounded-md border border-slate-300 bg-white p-1 shadow-md">
                  <span className="block px-2 py-1">Geral</span>
                  <span className="block px-2 py-1">Número</span>
                  <button type="button" onClick={() => {
                    if (selected && sim.attempt('btn:currency', 'click')) {
                      setCurrencyCells((previous) => previous.includes(selected) ? previous : [...previous, selected]);
                      setFormatsOpen(false);
                    }
                  }} className={cn('block w-full rounded px-2 py-1 text-left hover:bg-slate-100', hl('btn:currency'))}>Moeda</button>
                </div>
              )}
              <span className="text-xs text-slate-600">Número</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <button type="button" onClick={prepareSum} className={cn(tool, hl('btn:sum'))}><Sigma className="size-4" /> Soma Automática</button>
              <span className="text-xs text-slate-600">Edição</span>
            </div>
          </div>

          <div className="flex min-h-9 items-center gap-3 border-b border-slate-200 px-3 py-1.5 text-xs">
            <span className="w-12 rounded bg-slate-100 px-1 py-0.5 text-center font-mono">{selected || 'A1'}</span>
            <span className="text-slate-600">fx</span>
            <span className="truncate">{value}</span>
          </div>

          <div className="min-h-[300px] overflow-auto">
            <table aria-label="Folha de cálculo" className="border-collapse">
              <thead><tr>
                <th className="h-7 w-9 border border-slate-200 bg-slate-100" />
                {COLUMNS.map((column) => <th key={column} scope="col" className="h-7 w-28 min-w-20 border border-slate-200 bg-slate-100 text-xs">{column}</th>)}
              </tr></thead>
              <tbody>
                {ROWS.map((row) => <tr key={row}>
                  <th scope="row" className="w-9 border border-slate-200 bg-slate-100 text-xs">{row}</th>
                  {COLUMNS.map((column) => {
                    const id = column + row;
                    const editing = selected === id;
                    const committed = cells[id] ?? '';
                    const number = Number(committed.replace(',', '.'));
                    const display = currencyCells.includes(id) && committed && Number.isFinite(number) ? euro.format(number) : committed;
                    return (
                      <td key={id} className={cn('h-8 border border-slate-200 p-0', editing && 'outline outline-2 outline-emerald-700', hl('cell:' + id))}>
                        {editing ? (
                          <input
                            ref={editorRef}
                            aria-label={id}
                            value={draft ?? display}
                            onFocus={(event) => event.target.select()}
                            onClick={() => {
                              if (sim.step?.action === 'click') sim.attempt('cell:' + id, 'click');
                            }}
                            onChange={(event) => {
                              setDraft(event.target.value);
                              sim.attempt('cell:' + id, 'type', event.target.value);
                            }}
                            onKeyDown={(event) => {
                              if (event.key !== 'Enter') return;
                              event.preventDefault();
                              commit(id);
                            }}
                            className="h-full w-full min-w-0 bg-white px-1.5 outline-none"
                          />
                        ) : (
                          <button type="button" aria-label={display ? `${id}, ${display}` : id} onClick={() => selectCell(id)} className="h-8 w-full truncate px-1.5 text-left hover:bg-slate-50">{display}</button>
                        )}
                      </td>
                    );
                  })}
                </tr>)}
              </tbody>
            </table>
          </div>
          <div className="border-t border-slate-200 px-3 py-2 font-medium text-emerald-800">Folha1</div>
        </div>
      )}
    </SimChrome>
  );
}
