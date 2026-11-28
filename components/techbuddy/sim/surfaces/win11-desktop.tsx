'use client';

import { useState } from 'react';
import {
  Search, Wifi, Bluetooth, Volume2, Settings, Monitor, Palette, Eye, RefreshCw,
  Power, Plus, Check, ChevronRight, Smartphone, Headphones, Mouse, Plane, Sun, Moon, X,
} from 'lucide-react';
import { AppLogo } from '@/components/techbuddy/app-logo';
import { cn } from '@/lib/utils';
import type { SurfaceProps } from '@/lib/sim/types';
import { normalizeText, useSim } from '../sim-context';
import { HIGHLIGHT } from '../ui/highlight';

type SettingsSection = 'system' | 'bluetooth' | 'network' | 'personalization' | 'accessibility' | 'update';

const WALLPAPERS = [
  { id: 'wp_bloom', label: 'Windows 11 (Predefinido)', bg: 'from-sky-500 via-blue-600 to-indigo-800' },
  { id: 'wp_serra', label: 'Serra da Estrela', bg: 'from-emerald-500 via-teal-600 to-cyan-800' },
  { id: 'wp_por_do_sol', label: 'Pôr do Sol no Algarve', bg: 'from-amber-400 via-orange-500 to-rose-600' },
];

const WIFI_NETWORKS = [
  { id: 'wifi_casa', name: 'MEO-Casa-5G', isHotspot: false },
  { id: 'wifi_hotspot', name: 'Telemóvel (Hotspot)', isHotspot: true },
  { id: 'wifi_cafe', name: 'Cafe_Central_Publico', isHotspot: false },
];

const BT_DEVICES = [
  { id: 'bt_headphones', name: 'Auscultadores Sony', kind: 'Áudio', icon: Headphones },
  { id: 'bt_mouse', name: 'Rato Sem Fios Logitech', kind: 'Entrada', icon: Mouse },
];

const SEARCH_APPS = [
  { id: 'app_settings', name: 'Definições', desc: 'Aplicação do sistema' },
  { id: 'app_calc', name: 'Calculadora', desc: 'Aplicação' },
  { id: 'app_notepad', name: 'Bloco de Notas', desc: 'Aplicação' },
];

export function Win11DesktopSurface({ scenario, fullName }: SurfaceProps) {
  const sim = useSim();
  const data = scenario.data ?? {};
  const [wallpaper, setWallpaper] = useState<string>(data.wallpaper ?? 'wp_bloom');
  const [startOpen, setStartOpen] = useState(false);
  const [powerOpen, setPowerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [quickOpen, setQuickOpen] = useState(false);
  const [desktopCtx, setDesktopCtx] = useState(false);

  const [settingsOpen, setSettingsOpen] = useState<boolean>(!!data.startSettings);
  const [section, setSection] = useState<SettingsSection>(data.startSection ?? 'system');

  // Settings states
  const [wifiOn, setWifiOn] = useState<boolean>(data.wifiOn ?? true);
  const [connectedWifi, setConnectedWifi] = useState<string | null>(data.connectedWifi ?? null);
  const [wifiPrompt, setWifiPrompt] = useState<string | null>(null);
  const [wifiPass, setWifiPass] = useState('');
  const [airplaneOn, setAirplaneOn] = useState(false);

  const [btOn, setBtOn] = useState<boolean>(data.btOn ?? false);
  const [addBtOpen, setAddBtOpen] = useState(false);
  const [pairedBt, setPairedBt] = useState<string[]>([]);

  const [winMode, setWinMode] = useState<'light' | 'dark'>('light');
  const [nightLight, setNightLight] = useState(false);
  const [textScale, setTextScale] = useState<'100' | '125' | '150'>('100');
  const [updateChecked, setUpdateChecked] = useState(false);
  const [openedApp, setOpenedApp] = useState<string | null>(null);

  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const wp = WALLPAPERS.find((w) => w.id === wallpaper) ?? WALLPAPERS[0];
  const filteredApps = SEARCH_APPS.filter((a) => !searchQuery.trim() || normalizeText(a.name).includes(normalizeText(searchQuery)));

  return (
    <div className="relative rounded-xl overflow-hidden border border-slate-300 shadow-lg select-none bg-slate-900 text-slate-900">
      {/* Desktop area */}
      <div
        onContextMenu={(e) => {
          e.preventDefault();
          if (sim.attempt('desktop:bg', 'rightclick')) {
            setDesktopCtx(true);
            setStartOpen(false);
            setSearchOpen(false);
            setQuickOpen(false);
          }
        }}
        onClick={() => { if (desktopCtx) setDesktopCtx(false); }}
        className={cn('relative h-[430px] bg-gradient-to-br p-3 transition-all', wp.bg, hl('desktop:bg'))}
      >
        {/* Desktop right-click menu */}
        {desktopCtx && (
          <div className="absolute left-16 top-16 z-40 w-48 rounded-xl border border-slate-200 bg-white/95 backdrop-blur p-1.5 shadow-2xl text-xs">
            <div className="px-2.5 py-1.5 text-slate-400">Ver</div>
            <div className="px-2.5 py-1.5 text-slate-400">Ordenar por</div>
            <div className="my-1 border-t border-slate-200" />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                click('ctx:personalize', () => {
                  setDesktopCtx(false);
                  setSettingsOpen(true);
                  setSection('personalization');
                });
              }}
              className={cn('flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 hover:bg-slate-100 font-medium text-left', hl('ctx:personalize'))}
            >
              <Palette className="size-3.5 text-sky-600" /> Personalizar
            </button>
          </div>
        )}

        {/* Opened utility app banner */}
        {openedApp && !settingsOpen && (
          <div className="mx-auto mt-10 max-w-xs rounded-xl bg-white p-4 shadow-xl text-center">
            <p className="text-sm font-bold">{openedApp}</p>
            <p className="text-xs text-slate-500 mt-1">Aplicação aberta com sucesso.</p>
          </div>
        )}

        {/* Windows 11 Settings Window */}
        {settingsOpen && (
          <div className="relative z-20 mx-auto h-full max-w-3xl rounded-xl border border-slate-300 bg-[#f3f3f3] shadow-2xl flex flex-col overflow-hidden">
            {/* Title bar */}
            <div className="flex items-center justify-between px-3 py-2 bg-[#f3f3f3] border-b border-slate-200 text-xs font-semibold">
              <span className="flex items-center gap-2"><Settings className="size-3.5 text-sky-700" /> Definições</span>
              <button type="button" aria-label="Fechar Definições" onClick={() => setSettingsOpen(false)} className="rounded p-1 hover:bg-slate-200"><X className="size-3.5" /></button>
            </div>

            <div className="flex flex-1 min-h-0">
              {/* Settings Sidebar */}
              <nav aria-label="Secções das Definições" className="w-44 shrink-0 border-r border-slate-200 bg-[#f3f3f3] p-2 space-y-0.5 text-xs overflow-y-auto">
                <p className="px-2 py-1 text-[11px] font-semibold text-slate-600 truncate">{fullName || 'Utilizador'}</p>
                {([
                  ['system', 'Sistema', Monitor],
                  ['bluetooth', 'Bluetooth e dispositivos', Bluetooth],
                  ['network', 'Rede e Internet', Wifi],
                  ['personalization', 'Personalização', Palette],
                  ['accessibility', 'Acessibilidade', Eye],
                  ['update', 'Windows Update', RefreshCw],
                ] as const).map(([id, label, Icon]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => click('settings:' + id, () => { setSection(id); setWifiPrompt(null); setAddBtOpen(false); })}
                    className={cn('flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left hover:bg-black/5', section === id && 'bg-white font-semibold shadow-2xs', hl('settings:' + id))}
                  >
                    <Icon className="size-3.5 text-sky-700 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                ))}
              </nav>

              {/* Settings Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs">
                {section === 'system' && (
                  <>
                    <h3 className="text-base font-bold">Sistema</h3>
                    <div className="rounded-lg border border-slate-200 bg-white p-3 flex items-center justify-between">
                      <div>
                        <p className="font-semibold">Luz noturna</p>
                        <p className="text-[11px] text-slate-500">Usa cores mais quentes à noite para descansar a vista</p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={nightLight}
                        onClick={() => click('toggle:nightlight', () => setNightLight((v) => !v))}
                        className={cn('rounded-full px-3 py-1 font-semibold', nightLight ? 'bg-sky-600 text-white' : 'bg-slate-200 text-slate-700', hl('toggle:nightlight'))}
                      >
                        {nightLight ? 'Ativado' : 'Desativado'}
                      </button>
                    </div>
                  </>
                )}

                {section === 'bluetooth' && (
                  <>
                    <h3 className="text-base font-bold">Bluetooth e dispositivos</h3>
                    <div className="rounded-lg border border-slate-200 bg-white p-3 flex items-center justify-between">
                      <div>
                        <p className="font-semibold">Bluetooth</p>
                        <p className="text-[11px] text-slate-500">Ligar auscultadores, colunas ou rato sem fios</p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={btOn}
                        onClick={() => click('toggle:bluetooth', () => setBtOn((v) => !v))}
                        className={cn('rounded-full px-3 py-1 font-semibold', btOn ? 'bg-sky-600 text-white' : 'bg-slate-200 text-slate-700', hl('toggle:bluetooth'))}
                      >
                        {btOn ? 'Ativado' : 'Desativado'}
                      </button>
                    </div>
                    <button
                      type="button"
                      disabled={!btOn}
                      onClick={() => click('btn:addbt', () => setAddBtOpen(true))}
                      className={cn('inline-flex items-center gap-1.5 rounded-lg bg-sky-700 disabled:opacity-40 text-white px-3 py-2 font-semibold', hl('btn:addbt'))}
                    >
                      <Plus className="size-3.5" /> Adicionar dispositivo
                    </button>
                    {addBtOpen && (
                      <div className="rounded-lg border border-sky-200 bg-white p-3 space-y-2">
                        <p className="font-semibold">Dispositivos Bluetooth encontrados:</p>
                        {BT_DEVICES.map((d) => {
                          const Icon = d.icon;
                          const isPaired = pairedBt.includes(d.id);
                          return (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => click('pair:' + d.id, () => { setPairedBt((p) => [...new Set([...p, d.id])]); setAddBtOpen(false); })}
                              className={cn('flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 hover:bg-slate-50', hl('pair:' + d.id))}
                            >
                              <span className="flex items-center gap-2 font-medium"><Icon className="size-4 text-sky-700" /> {d.name}</span>
                              <span className="text-[11px] text-sky-700 font-semibold">{isPaired ? 'Ligado' : 'Ligar'}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                    {pairedBt.length > 0 && (
                      <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-800 font-medium">
                        Ligado: {pairedBt.map((id) => BT_DEVICES.find((d) => d.id === id)?.name).join(', ')}
                      </div>
                    )}
                  </>
                )}

                {section === 'network' && (
                  <>
                    <h3 className="text-base font-bold">Rede e Internet</h3>
                    <div className="rounded-lg border border-slate-200 bg-white p-3 flex items-center justify-between">
                      <span className="flex items-center gap-2 font-semibold"><Wifi className="size-4 text-sky-700" /> Wi-Fi</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={wifiOn}
                        onClick={() => click('toggle:wifi', () => setWifiOn((v) => !v))}
                        className={cn('rounded-full px-3 py-1 font-semibold', wifiOn ? 'bg-sky-600 text-white' : 'bg-slate-200 text-slate-700', hl('toggle:wifi'))}
                      >
                        {wifiOn ? 'Ativado' : 'Desativado'}
                      </button>
                    </div>
                    {wifiOn && (
                      <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-1.5">
                        <p className="font-semibold mb-1">Mostrar redes disponíveis</p>
                        {WIFI_NETWORKS.map((net) => (
                          <div key={net.id} className="space-y-1.5">
                            <button
                              type="button"
                              onClick={() => click('wifi:' + net.id, () => { setWifiPrompt(net.id); setWifiPass(''); })}
                              className={cn('flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2 hover:bg-slate-50', connectedWifi === net.id && 'border-emerald-400 bg-emerald-50', hl('wifi:' + net.id))}
                            >
                              <span className="flex items-center gap-2 font-medium">
                                {net.isHotspot ? <Smartphone className="size-4 text-emerald-700" /> : <Wifi className="size-4 text-sky-700" />}
                                {net.name}
                              </span>
                              <span className="text-[11px] font-semibold text-sky-700">
                                {connectedWifi === net.id ? 'Ligado' : 'Ligar'}
                              </span>
                            </button>
                            {wifiPrompt === net.id && (
                              <div className="flex items-center gap-2 pl-2">
                                <input
                                  autoFocus
                                  aria-label="Chave de segurança de rede"
                                  value={wifiPass}
                                  onChange={(e) => { setWifiPass(e.target.value); sim.attempt('field:wifipass', 'type', e.target.value); }}
                                  placeholder="Chave de segurança de rede"
                                  className={cn('flex-1 rounded-md border border-slate-300 px-2.5 py-1.5 text-xs outline-none', hl('field:wifipass'))}
                                />
                                <button
                                  type="button"
                                  disabled={!wifiPass.trim()}
                                  onClick={() => click('btn:wificonnect', () => { setConnectedWifi(net.id); setWifiPrompt(null); })}
                                  className={cn('rounded-md bg-sky-700 disabled:opacity-40 px-3 py-1.5 font-semibold text-white', hl('btn:wificonnect'))}
                                >
                                  Seguinte
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="rounded-lg border border-slate-200 bg-white p-3 flex items-center justify-between">
                      <span className="flex items-center gap-2 font-semibold"><Plane className="size-4 text-slate-600" /> Modo de avião</span>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={airplaneOn}
                        onClick={() => click('toggle:airplane', () => { setAirplaneOn((v) => !v); setWifiOn(false); })}
                        className={cn('rounded-full px-3 py-1 font-semibold', airplaneOn ? 'bg-sky-600 text-white' : 'bg-slate-200 text-slate-700', hl('toggle:airplane'))}
                      >
                        {airplaneOn ? 'Ativado' : 'Desativado'}
                      </button>
                    </div>
                  </>
                )}

                {section === 'personalization' && (
                  <>
                    <h3 className="text-base font-bold">Personalização</h3>
                    <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-2">
                      <p className="font-semibold">Fundo (Wallpaper)</p>
                      <div className="grid grid-cols-3 gap-2">
                        {WALLPAPERS.map((w) => (
                          <button
                            key={w.id}
                            type="button"
                            onClick={() => click('wp:' + w.id, () => setWallpaper(w.id))}
                            className={cn('rounded-lg border-2 overflow-hidden text-left', wallpaper === w.id ? 'border-sky-600' : 'border-slate-200', hl('wp:' + w.id))}
                          >
                            <div className={cn('h-12 bg-gradient-to-br', w.bg)} />
                            <p className="p-1.5 text-[10px] font-medium truncate">{w.label}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="rounded-lg border border-slate-200 bg-white p-3 flex items-center justify-between">
                      <div>
                        <p className="font-semibold">Escolher o modo (Cores)</p>
                        <p className="text-[11px] text-slate-500">Alternar entre modo Claro e Escuro no Windows</p>
                      </div>
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => click('mode:light', () => setWinMode('light'))} className={cn('inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-medium', winMode === 'light' ? 'bg-sky-700 text-white border-sky-700' : 'bg-white border-slate-300', hl('mode:light'))}><Sun className="size-3" /> Claro</button>
                        <button type="button" onClick={() => click('mode:dark', () => setWinMode('dark'))} className={cn('inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-medium', winMode === 'dark' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-300', hl('mode:dark'))}><Moon className="size-3" /> Escuro</button>
                      </div>
                    </div>
                  </>
                )}

                {section === 'accessibility' && (
                  <>
                    <h3 className="text-base font-bold">Acessibilidade</h3>
                    <div className="rounded-lg border border-slate-200 bg-white p-3 space-y-2.5">
                      <p className="font-semibold">Tamanho do texto</p>
                      <p className="text-[11px] text-slate-500">Aumenta as letras do Windows para ler com mais conforto.</p>
                      <div className="flex gap-2">
                        {(['100', '125', '150'] as const).map((pct) => (
                          <button
                            key={pct}
                            type="button"
                            onClick={() => click('scale:' + pct, () => setTextScale(pct))}
                            className={cn('rounded-md border px-3 py-1.5 font-semibold', textScale === pct ? 'bg-sky-700 text-white border-sky-700' : 'bg-white border-slate-300', hl('scale:' + pct))}
                          >
                            {pct}%
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => click('btn:applyscale', () => {})}
                        className={cn('rounded-md bg-sky-700 px-3.5 py-1.5 font-semibold text-white', hl('btn:applyscale'))}
                      >
                        Aplicar
                      </button>
                    </div>
                  </>
                )}

                {section === 'update' && (
                  <>
                    <h3 className="text-base font-bold">Windows Update</h3>
                    <div className="rounded-lg border border-slate-200 bg-white p-4 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{updateChecked ? 'O computador está atualizado' : 'Verificar atualizações de segurança'}</p>
                        <p className="text-[11px] text-slate-500">Manter o Windows atualizado protege contra vírus.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => click('btn:checkupdates', () => setUpdateChecked(true))}
                        className={cn('rounded-md bg-sky-700 px-3.5 py-2 font-semibold text-white shrink-0', hl('btn:checkupdates'))}
                      >
                        {updateChecked ? <span className="inline-flex items-center gap-1"><Check className="size-3.5" /> Atualizado</span> : 'Procurar atualizações'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Start Menu */}
        {startOpen && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 w-80 rounded-xl border border-slate-200 bg-white/95 backdrop-blur p-4 shadow-2xl space-y-3">
            <p className="text-xs font-semibold text-slate-600">Afixadas</p>
            <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
              <button
                type="button"
                onClick={() => click('start:settings', () => { setStartOpen(false); setSettingsOpen(true); })}
                className={cn('flex flex-col items-center gap-1 rounded-lg p-2 hover:bg-slate-100', hl('start:settings'))}
              >
                <Settings className="size-6 text-sky-700" /> Definições
              </button>
              <button
                type="button"
                onClick={() => click('start:calc', () => { setStartOpen(false); setOpenedApp('Calculadora'); })}
                className={cn('flex flex-col items-center gap-1 rounded-lg p-2 hover:bg-slate-100', hl('start:calc'))}
              >
                <Monitor className="size-6 text-indigo-600" /> Calculadora
              </button>
              <button
                type="button"
                onClick={() => click('start:notepad', () => { setStartOpen(false); setOpenedApp('Bloco de Notas'); })}
                className={cn('flex flex-col items-center gap-1 rounded-lg p-2 hover:bg-slate-100', hl('start:notepad'))}
              >
                <Palette className="size-6 text-emerald-600" /> Bloco de Notas
              </button>
            </div>
            <div className="relative flex items-center justify-between pt-2 border-t border-slate-200">
              <span className="text-xs font-medium text-slate-700">{fullName || 'Utilizador'}</span>
              <button
                type="button"
                aria-label="Energia"
                title="Energia"
                onClick={() => click('start:power', () => setPowerOpen((o) => !o))}
                className={cn('p-1.5 rounded-lg hover:bg-slate-100', hl('start:power'))}
              >
                <Power className="size-4 text-slate-700" />
              </button>
              {powerOpen && (
                <div className="absolute right-0 bottom-full mb-1 w-36 rounded-lg border border-slate-200 bg-white p-1 shadow-xl text-xs">
                  <button type="button" onClick={() => click('power:sleep', () => { setPowerOpen(false); setStartOpen(false); })} className={cn('block w-full rounded px-2.5 py-1.5 text-left hover:bg-slate-100', hl('power:sleep'))}>Suspender</button>
                  <button type="button" onClick={() => click('power:restart', () => { setPowerOpen(false); setStartOpen(false); })} className={cn('block w-full rounded px-2.5 py-1.5 text-left hover:bg-slate-100', hl('power:restart'))}>Reiniciar</button>
                  <button type="button" onClick={() => click('power:shutdown', () => { setPowerOpen(false); setStartOpen(false); })} className={cn('block w-full rounded px-2.5 py-1.5 text-left hover:bg-slate-100', hl('power:shutdown'))}>Encerrar</button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Windows Search Panel */}
        {searchOpen && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 w-80 rounded-xl border border-slate-200 bg-white/95 backdrop-blur p-3 shadow-2xl space-y-2">
            <div className="flex items-center gap-2 rounded-full border border-sky-400 bg-white px-3 py-1.5">
              <Search className="size-3.5 text-slate-500" />
              <input
                autoFocus
                aria-label="Pesquisar no Windows"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); sim.attempt('field:winsearch', 'type', e.target.value); }}
                placeholder="Escreve aqui para pesquisar"
                className={cn('flex-1 bg-transparent text-xs outline-none', hl('field:winsearch'))}
              />
            </div>
            <div className="space-y-1">
              {filteredApps.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => click('winsearch:' + a.id, () => {
                    setSearchOpen(false);
                    if (a.id === 'app_settings') setSettingsOpen(true);
                    else setOpenedApp(a.name);
                  })}
                  className={cn('flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs hover:bg-slate-100', hl('winsearch:' + a.id))}
                >
                  <span><strong className="block font-semibold">{a.name}</strong><span className="text-[10px] text-slate-500">{a.desc}</span></span>
                  <ChevronRight className="size-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quick Settings Flyout */}
        {quickOpen && (
          <div className="absolute bottom-2 right-2 z-30 w-64 rounded-xl border border-slate-200 bg-white/95 backdrop-blur p-3 shadow-2xl space-y-2.5 text-xs">
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => click('quick:wifi', () => setWifiOn((v) => !v))}
                className={cn('flex flex-col items-center gap-1 rounded-lg border p-2 font-medium', wifiOn ? 'bg-sky-600 text-white border-sky-600' : 'bg-slate-100 border-slate-200', hl('quick:wifi'))}
              >
                <Wifi className="size-4" /> Wi-Fi
              </button>
              <button
                type="button"
                onClick={() => click('quick:bluetooth', () => setBtOn((v) => !v))}
                className={cn('flex flex-col items-center gap-1 rounded-lg border p-2 font-medium', btOn ? 'bg-sky-600 text-white border-sky-600' : 'bg-slate-100 border-slate-200', hl('quick:bluetooth'))}
              >
                <Bluetooth className="size-4" /> Bluetooth
              </button>
              <button
                type="button"
                onClick={() => click('quick:airplane', () => { setAirplaneOn((v) => !v); setWifiOn(false); })}
                className={cn('flex flex-col items-center gap-1 rounded-lg border p-2 font-medium', airplaneOn ? 'bg-sky-600 text-white border-sky-600' : 'bg-slate-100 border-slate-200', hl('quick:airplane'))}
              >
                <Plane className="size-4" /> Avião
              </button>
            </div>
            <button
              type="button"
              onClick={() => click('quick:settings', () => { setQuickOpen(false); setSettingsOpen(true); setSection('network'); })}
              className={cn('flex w-full items-center justify-between rounded-lg bg-slate-100 hover:bg-slate-200 px-3 py-1.5 font-medium', hl('quick:settings'))}
            >
              <span>Todas as definições</span>
              <Settings className="size-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Windows 11 Taskbar */}
      <div className="h-11 bg-[#eff4f9] border-t border-slate-300 px-3 flex items-center justify-between text-xs">
        <span className="w-20" />
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Iniciar"
            title="Iniciar"
            onClick={() => click('taskbar:start', () => { setStartOpen((o) => !o); setSearchOpen(false); setQuickOpen(false); })}
            className={cn('p-1.5 rounded-md hover:bg-white', startOpen && 'bg-white shadow-2xs', hl('taskbar:start'))}
          >
            <AppLogo app="windows-11" alt="" className="size-5" />
          </button>
          <button
            type="button"
            aria-label="Pesquisar no Windows"
            onClick={() => click('taskbar:search', () => { setSearchOpen((o) => !o); setStartOpen(false); setQuickOpen(false); setSearchQuery(''); })}
            className={cn('flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-slate-600 hover:bg-slate-50 w-44', hl('taskbar:search'))}
          >
            <Search className="size-3.5" /> <span>Pesquisar</span>
          </button>
        </div>
        <button
          type="button"
          aria-label="Definições Rápidas (Wi-Fi, Som, Bateria)"
          onClick={() => click('taskbar:quick', () => { setQuickOpen((o) => !o); setStartOpen(false); setSearchOpen(false); })}
          className={cn('flex items-center gap-2 rounded-md px-2.5 py-1.5 hover:bg-white', quickOpen && 'bg-white shadow-2xs', hl('taskbar:quick'))}
        >
          <Wifi className="size-3.5 text-slate-700" />
          <Volume2 className="size-3.5 text-slate-700" />
          <span className="text-[11px] font-medium text-slate-700">14:30</span>
        </button>
      </div>
    </div>
  );
}
