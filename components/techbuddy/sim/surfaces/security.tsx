'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useSim } from '../sim-context';
import { SimChrome } from '../sim-chrome';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { BrowserWindow } from '../ui/browser-window';
import type { SurfaceProps } from '@/lib/sim/types';
import { ShieldCheck, Flag, ExternalLink, Lock, Phone, Download, Smartphone, Eye, EyeOff, AlertTriangle, ChevronDown, Slash } from 'lucide-react';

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
  const [reportMenu, setReportMenu] = useState(false);
  const [reported, setReported] = useState(false);
  const [selectedConversation, setSelectedConversation] = useState(false);
  const [blockDialog, setBlockDialog] = useState(false);
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelPress() {
    if (pressTimer.current !== null) clearTimeout(pressTimer.current);
    pressTimer.current = null;
  }

  useEffect(() => cancelPress, []);

  const act = (id: string) => sim.isActive(id);
  const ring = 'relative z-20 ring-2 ring-primary ring-offset-1 rounded animate-sim-pulse';
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  if (kind === 'popup') {
    return (
      <BrowserWindow
        tabs={reported ? [{ title: 'Novo separador' }] : [{ title: 'Aviso de segurança' }, { title: 'Novo separador' }]}
        url={reported ? '' : 'aviso-de-seguranca.example'}
        initials={initials}
        canGoBack={false}
        onCloseTab={() => setReported(true)}
      >
        <div className="min-h-[340px] bg-slate-100 p-5">
          {!reported && (
            <div className="mx-auto max-w-lg overflow-hidden rounded-xl border-2 border-red-500 bg-white shadow-lg">
              <p className="flex items-center gap-2 bg-red-700 px-4 py-2 text-sm font-bold text-white"><AlertTriangle className="size-4" /> AVISO DE SEGURANÇA</p>
              <div className="p-5 text-center">
                <p className="font-bold text-red-700">O SEU COMPUTADOR ESTÁ INFETADO!</p>
                <p className="mt-1 text-sm text-slate-600">Foram detetados 5 vírus. Aja já para proteger os seus dados!</p>
                <div className="mx-auto mt-4 grid max-w-xs gap-2">
                  <button type="button" onClick={() => click('btn:download')} className="inline-flex items-center justify-center gap-2 rounded-md bg-red-700 px-3 py-2 text-sm font-semibold text-white"><Download className="size-4" /> Limpar agora (transferir)</button>
                  <button type="button" onClick={() => click('btn:callnumber')} className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 px-3 py-2 text-sm"><Phone className="size-4" /> Ligar para o apoio</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </BrowserWindow>
    );
  }

  return (
    <SimChrome appName={kind === 'email' ? 'Outlook' : kind === 'sms' ? 'Mensagens Google' : 'Segurança Online'} icon={kind === 'email' ? <AppLogo app="outlook" alt="" className="size-4" /> : <ShieldCheck className="size-4 text-emerald-600" />} fullName={fullName} initials={initials}>
      <div className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 min-h-[440px] p-5">

        {/* PHISHING EMAIL */}
        {kind === 'email' && !reported && (
          <div className="max-w-lg mx-auto bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="relative flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2 text-slate-900">
              <button type="button" aria-expanded={reportMenu} onClick={() => click('btn:report', () => setReportMenu(!reportMenu))} className={cn('inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm hover:bg-slate-100', act('btn:report') && ring)}><Flag className="size-4" /> Denunciar <ChevronDown className="size-3" /></button>
              {reportMenu && (
                <div className="absolute left-4 top-full z-30 w-44 space-y-1 rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
                  <button type="button" onClick={() => click('menu:report-phishing', () => { setReportMenu(false); setReported(true); })} className={cn('block w-full rounded px-3 py-2 text-left hover:bg-slate-100', act('menu:report-phishing') && ring)}>Phishing</button>
                  <button type="button" onClick={() => click('menu:report-junk')} className="block w-full rounded px-3 py-2 text-left hover:bg-slate-100">E-mail de lixo</button>
                </div>
              )}
            </div>
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
              <p className="text-xs text-slate-500">De: <span className="font-medium">{data.sender ?? 'premios@loteria.example'}</span></p>
              <p className="font-semibold mt-1">{data.subject ?? 'PARABÉNS! GANHOU 1.000.000 €!!!'}</p>
            </div>
            <div className="p-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <p>{data.body ?? 'O seu email foi sorteado! Para receber o prémio, clique no link abaixo e introduza os seus dados bancários nas próximas 24 horas, senão perde tudo!'}</p>
              <button type="button" onClick={() => click('btn:openlink')} className="mt-3 inline-flex items-center gap-1.5 text-sm text-sky-700 underline"><ExternalLink className="size-3.5" /> {data.link ?? 'www.receber-premio.example'}</button>
            </div>
          </div>
        )}

        {/* PHISHING SMS */}
        {kind === 'sms' && !reported && (
          <div className="max-w-xs mx-auto">
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="flex h-12 items-center gap-2 border-b border-slate-200 px-4">
                <Smartphone className="size-4 text-slate-500" />
                <span className="grow font-medium">{selectedConversation ? '1 selecionada' : 'Mensagens'}</span>
                {selectedConversation && <button type="button" aria-label="Bloquear" title="Bloquear" onClick={() => click('btn:block', () => setBlockDialog(true))} className={cn('rounded-full p-2 hover:bg-slate-100', act('btn:block') && ring)}><Slash className="size-5" /></button>}
              </div>
              <button type="button"
                aria-pressed={selectedConversation}
                onContextMenu={(event) => event.preventDefault()}
                onPointerDown={() => { pressTimer.current = setTimeout(() => {
                  pressTimer.current = null;
                  if (!selectedConversation && sim.attempt('item:conversation', 'longpress')) setSelectedConversation(true);
                }, 550); }}
                onPointerUp={cancelPress}
                onPointerLeave={cancelPress}
                onPointerCancel={cancelPress}
                onClick={(event) => {
                  if (selectedConversation) return;
                  if (event.detail === 0) {
                    if (sim.attempt('item:conversation', 'longpress')) setSelectedConversation(true);
                  } else {
                    click('item:conversation');
                  }
                }}
                className={cn('block w-full touch-manipulation p-4 text-left', selectedConversation ? 'bg-blue-50 text-slate-900' : 'hover:bg-slate-100 hover:text-slate-900', act('item:conversation') && ring)}
              >
                <span className="block font-semibold">{data.sender ?? '+351 912 000 000'}</span>
                <span className="mt-1 block text-sm">{data.body ?? 'CTT: a sua encomenda está retida. Pague a taxa em ctt-taxa.example'}</span>
              </button>
            </div>
            {blockDialog && (
              <section role="dialog" aria-label="Bloquear conversa" className="mx-auto mt-3 max-w-xs space-y-3 rounded-2xl border border-slate-200 bg-white p-4 text-slate-800 shadow-lg">
                <p>Bloquear esta conversa?</p>
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setBlockDialog(false)} className="rounded px-3 py-1.5 hover:bg-slate-100">Cancelar</button>
                  <button type="button" onClick={() => click('dialog:block-ok', () => { setBlockDialog(false); setReported(true); })} className={cn('rounded bg-blue-800 px-3 py-1.5 text-white', act('dialog:block-ok') && ring)}>OK</button>
                </div>
              </section>
            )}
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
              <input type={showPw ? 'text' : 'password'} autoComplete="new-password" aria-label="Palavra-passe de treino" value={password} onChange={(e) => { setPassword(e.target.value); sim.attempt('field:password', 'type', e.target.value); }} className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
              <button type="button" aria-label={showPw ? 'Ocultar' : 'Mostrar'} onClick={() => setShowPw((v) => !v)} className="text-slate-400">{showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
            </div>
            <button onClick={() => click('btn:createaccount', () => {})} className={cn('mt-4 w-full px-4 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold', act('btn:createaccount') && ring)}>Criar conta</button>
          </div>
        )}

        {/* SAFE vs FAKE LINK */}
        {kind === 'link' && (
          <div className="max-w-lg mx-auto">
            <p className="text-sm text-center text-slate-500 mb-4">Queres entrar no site do teu banco (Caixa Geral de Depósitos). Qual destes endereços é o verdadeiro e seguro?</p>
            <div className="space-y-3">
              <button onClick={() => click('link:safe', () => {})} className={cn('w-full flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-left', act('link:safe') && ring)}>
                <ExternalLink className="w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">https://www.cgd.pt</span>
              </button>
              <button onClick={() => click('link:fake', () => {})} className={cn('w-full flex items-center gap-3 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-left', act('link:fake') && ring)}>
                <ExternalLink className="w-5 h-5 shrink-0" />
                <span className="text-sm font-medium">https://cgd-acesso.example</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </SimChrome>
  );
}
