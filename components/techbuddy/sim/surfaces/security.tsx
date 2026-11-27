'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import type { SurfaceProps } from '@/lib/sim/types';
import { ShieldCheck, Flag, Trash2, ExternalLink, Reply, X, Lock, Phone, Download, Smartphone, Eye, EyeOff, AlertTriangle } from 'lucide-react';

// A decision-based surface for online-safety training. The scenario sets
// data.kind ('email' | 'sms' | 'popup' | 'password' | 'link') and the learner
// must choose the SAFE action. Wrong (dangerous) choices are rejected with a
// nudge by the engine, so the learner only progresses by acting safely.

export function SecuritySurface({ scenario, fullName, initials }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const kind: string = data.kind ?? 'email';
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  return (
    <SimChrome appName="Segurança Online" icon={<ShieldCheck className="w-4 h-4 text-emerald-500" />} fullName={fullName} initials={initials}>
      <div className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 min-h-[440px] p-5">

        {/* PHISHING EMAIL */}
        {kind === 'email' && (
          <div className="max-w-lg mx-auto bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
              <p className="text-xs text-slate-400">De: <span className="text-red-600 font-medium">{data.sender ?? 'premios@loteria-premiada-online.com'}</span></p>
              <p className="font-semibold mt-1">{data.subject ?? 'PARABÉNS! GANHOU 1.000.000 €!!!'}</p>
            </div>
            <div className="p-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>{data.body ?? 'O seu email foi sorteado! Para receber o prémio, clique no link abaixo e introduza os seus dados bancários nas próximas 24 horas, senão perde tudo!'}</p>
              <button onClick={() => click('btn:openlink', () => {})} className={cn('mt-3 inline-flex items-center gap-1.5 text-sky-600 underline text-sm', act('btn:openlink') && ring)}><ExternalLink className="w-3.5 h-3.5" /> www.receber-premio-agora.xyz</button>
            </div>
            <div className="flex flex-wrap gap-2 px-4 py-3 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40">
              <button onClick={() => click('btn:report', () => {})} className={cn('inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-500 text-white text-sm font-medium', act('btn:report') && ring)}><Flag className="w-4 h-4" /> Marcar como falso</button>
              <button onClick={() => click('btn:delete', () => {})} className={cn('inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-200 dark:bg-slate-700 text-sm font-medium', act('btn:delete') && ring)}><Trash2 className="w-4 h-4" /> Eliminar</button>
              <button onClick={() => click('btn:reply', () => {})} className={cn('inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-200 dark:bg-slate-700 text-sm font-medium', act('btn:reply') && ring)}><Reply className="w-4 h-4" /> Responder</button>
            </div>
          </div>
        )}

        {/* PHISHING SMS */}
        {kind === 'sms' && (
          <div className="max-w-xs mx-auto">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2"><Smartphone className="w-4 h-4 text-slate-400" /><span className="text-sm font-medium">{data.sender ?? '+351 912 000 000'}</span></div>
              <div className="p-4">
                <div className="bg-slate-100 dark:bg-slate-700 rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-sm">
                  {data.body ?? 'CTT: a sua encomenda está retida. Pague a taxa de 2€ aqui para a receber: http://ctt-taxa.xyz'}
                </div>
                <button onClick={() => click('btn:openlink', () => {})} className={cn('mt-3 inline-flex items-center gap-1.5 text-sky-600 underline text-sm', act('btn:openlink') && ring)}><ExternalLink className="w-3.5 h-3.5" /> Abrir link</button>
              </div>
            </div>
            <div className="flex gap-2 mt-3 justify-center">
              <button onClick={() => click('btn:report', () => {})} className={cn('inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-500 text-white text-sm font-medium', act('btn:report') && ring)}><Flag className="w-4 h-4" /> Denunciar</button>
              <button onClick={() => click('btn:delete', () => {})} className={cn('inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-slate-200 dark:bg-slate-700 text-sm font-medium', act('btn:delete') && ring)}><Trash2 className="w-4 h-4" /> Apagar</button>
            </div>
          </div>
        )}

        {/* FAKE VIRUS POPUP */}
        {kind === 'popup' && (
          <div className="relative max-w-lg mx-auto">
            <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 text-center text-slate-400">
              <p className="text-sm">Estavas a ver um site normal quando apareceu esta janela...</p>
            </div>
            <div className="mt-4 rounded-xl border-2 border-red-500 bg-white dark:bg-slate-800 shadow-2xl overflow-hidden">
              <div className="bg-red-600 text-white px-4 py-2 flex items-center justify-between">
                <span className="text-sm font-bold flex items-center gap-1.5"><AlertTriangle className="w-4 h-4" /> AVISO DE SEGURANÇA</span>
                <button onClick={() => click('btn:closepopup', () => {})} className={cn('p-0.5 rounded hover:bg-white/20', act('btn:closepopup') && ring)}><X className="w-4 h-4" /></button>
              </div>
              <div className="p-5 text-center">
                <p className="font-bold text-red-600">O SEU COMPUTADOR ESTÁ INFETADO!</p>
                <p className="text-sm text-slate-500 mt-1">Foram detetados 5 vírus. Aja já para proteger os seus dados!</p>
                <div className="flex flex-col gap-2 mt-4 max-w-xs mx-auto">
                  <button onClick={() => click('btn:download', () => {})} className={cn('inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-red-600 text-white text-sm font-semibold', act('btn:download') && ring)}><Download className="w-4 h-4" /> Limpar agora (descarregar)</button>
                  <button onClick={() => click('btn:callnumber', () => {})} className={cn('inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-slate-200 dark:bg-slate-700 text-sm font-medium', act('btn:callnumber') && ring)}><Phone className="w-4 h-4" /> Ligar para o apoio 800-000-000</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STRONG PASSWORD */}
        {kind === 'password' && (
          <div className="max-w-sm mx-auto bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-5">
            <p className="font-semibold text-center mb-1">Criar uma conta nova</p>
            <p className="text-xs text-slate-400 text-center mb-4">Escolhe uma palavra-passe forte e segura.</p>
            <label className="text-xs text-slate-400">Email</label>
            <div className="mt-1 mb-3 px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700 text-sm bg-slate-50 dark:bg-slate-900/40 text-slate-400">{data.email ?? 'a.minha.conta@gmail.com'}</div>
            <label className="text-xs text-slate-400">Palavra-passe</label>
            <div className={cn('mt-1 flex items-center gap-2 px-3 py-2 rounded-md border border-slate-200 dark:border-slate-700', act('field:password') && ring)}>
              <Lock className="w-4 h-4 text-slate-400" />
              <input type={showPw ? 'text' : 'password'} value={password} onChange={(e) => { setPassword(e.target.value); sim.attempt('field:password', 'type', e.target.value); }} placeholder="Escreve uma palavra-passe forte" className="flex-1 bg-transparent text-sm outline-none" />
              <button type="button" onClick={() => setShowPw((v) => !v)} className="text-slate-400">{showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">Dica: mistura letras grandes e pequenas, números e um símbolo (ex: <span className="font-mono">Casa&amp;Jardim2024</span>).</p>
            <button onClick={() => click('btn:createaccount', () => {})} className={cn('mt-4 w-full px-4 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold', act('btn:createaccount') && ring)}>Criar conta</button>
          </div>
        )}

        {/* SAFE vs FAKE LINK */}
        {kind === 'link' && (
          <div className="max-w-lg mx-auto">
            <p className="text-sm text-center text-slate-500 mb-4">Queres entrar no site do teu banco (Caixa Geral de Depósitos). Qual destes endereços é o verdadeiro e seguro?</p>
            <div className="space-y-3">
              <button onClick={() => click('link:safe', () => {})} className={cn('w-full flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-left', act('link:safe') && ring)}>
                <Lock className="w-5 h-5 text-emerald-500 shrink-0" />
                <span className="text-sm font-medium">https://www.cgd.pt</span>
              </button>
              <button onClick={() => click('link:fake', () => {})} className={cn('w-full flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-left', act('link:fake') && ring)}>
                <ExternalLink className="w-5 h-5 text-red-500 shrink-0" />
                <span className="text-sm font-medium">http://cgd-seguro-cliente.xyz</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </SimChrome>
  );
}
