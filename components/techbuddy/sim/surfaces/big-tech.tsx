'use client';

import { useState } from 'react';
import { Globe, Cloud, Mail, Search, Compass, Users, Cpu, CheckCircle2 } from 'lucide-react';
import { AppLogo, type AppLogoKey } from '@/components/techbuddy/app-logo';
import { cn } from '@/lib/utils';
import type { SurfaceProps } from '@/lib/sim/types';
import { useSim } from '../sim-context';
import { BrowserWindow } from '../ui/browser-window';
import { HIGHLIGHT } from '../ui/highlight';

type CompanyId = 'google' | 'microsoft' | 'meta' | 'apple' | 'amazon' | 'nvidia';
type CategoryId = 'all' | 'cloud' | 'email' | 'browser' | 'search' | 'social' | 'ai';

interface ServiceItem {
  id: string;
  name: string;
  company: CompanyId;
  category: Exclude<CategoryId, 'all'>;
  role: string;
  logo?: AppLogoKey;
}

const COMPANIES: { id: CompanyId; name: string; tagline: string; logo?: AppLogoKey; badge: string }[] = [
  { id: 'google', name: 'Google', tagline: 'Pesquisa, Android, YouTube e produtividade na web', logo: 'google', badge: 'bg-blue-50 text-blue-800 border-blue-200' },
  { id: 'microsoft', name: 'Microsoft', tagline: 'Windows 11, Office (Word/Excel), Outlook e OneDrive', logo: 'windows-11', badge: 'bg-sky-50 text-sky-800 border-sky-200' },
  { id: 'meta', name: 'Meta', tagline: 'Redes sociais e mensagens: Facebook, Instagram e WhatsApp', logo: 'facebook', badge: 'bg-indigo-50 text-indigo-800 border-indigo-200' },
  { id: 'apple', name: 'Apple', tagline: 'iPhone, iPad, Mac, Safari e iCloud', badge: 'bg-slate-100 text-slate-800 border-slate-300' },
  { id: 'amazon', name: 'Amazon', tagline: 'Compras online (Prime), Kindle, Alexa e nuvem AWS', badge: 'bg-amber-50 text-amber-900 border-amber-200' },
  { id: 'nvidia', name: 'NVIDIA', tagline: 'Chips gráficos (GPUs) que alimentam jogos e Inteligência Artificial', badge: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
];

const CATEGORIES: { id: CategoryId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'all', label: 'Todos', icon: Globe },
  { id: 'cloud', label: 'Nuvem', icon: Cloud },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'browser', label: 'Browsers', icon: Compass },
  { id: 'search', label: 'Pesquisa', icon: Search },
  { id: 'social', label: 'Redes Sociais', icon: Users },
  { id: 'ai', label: 'IA e Chips', icon: Cpu },
];

const SERVICES: ServiceItem[] = [
  { id: 'svc_chrome', name: 'Google Chrome', company: 'google', category: 'browser', role: 'Navegador web da Google', logo: 'google-chrome' },
  { id: 'svc_gmail', name: 'Gmail', company: 'google', category: 'email', role: 'Serviço de email da Google', logo: 'gmail' },
  { id: 'svc_gdrive', name: 'Google Drive', company: 'google', category: 'cloud', role: 'Armazenamento na nuvem da Google', logo: 'google' },
  { id: 'svc_gsearch', name: 'Pesquisa Google', company: 'google', category: 'search', role: 'Motor de pesquisa mais usado no mundo', logo: 'google' },
  { id: 'svc_youtube', name: 'YouTube', company: 'google', category: 'social', role: 'Plataforma de vídeos da Google', logo: 'youtube' },
  { id: 'svc_gemini', name: 'Google Gemini', company: 'google', category: 'ai', role: 'Assistente de IA da Google', logo: 'gemini' },

  { id: 'svc_edge', name: 'Microsoft Edge', company: 'microsoft', category: 'browser', role: 'Navegador oficial do Windows 11', logo: 'microsoft-edge' },
  { id: 'svc_outlook', name: 'Outlook', company: 'microsoft', category: 'email', role: 'Serviço de email e calendário da Microsoft', logo: 'outlook' },
  { id: 'svc_onedrive', name: 'OneDrive', company: 'microsoft', category: 'cloud', role: 'Nuvem pessoal da Microsoft', logo: 'onedrive' },
  { id: 'svc_bing', name: 'Microsoft Bing', company: 'microsoft', category: 'search', role: 'Motor de pesquisa da Microsoft', logo: 'windows-11' },
  { id: 'svc_copilot', name: 'Microsoft Copilot', company: 'microsoft', category: 'ai', role: 'Assistente de IA da Microsoft', logo: 'copilot' },

  { id: 'svc_facebook', name: 'Facebook', company: 'meta', category: 'social', role: 'Rede social da Meta', logo: 'facebook' },
  { id: 'svc_instagram', name: 'Instagram', company: 'meta', category: 'social', role: 'Rede de fotografias e histórias da Meta', logo: 'instagram' },
  { id: 'svc_whatsapp', name: 'WhatsApp', company: 'meta', category: 'social', role: 'Aplicação de mensagens e chamadas da Meta', logo: 'whatsapp' },

  { id: 'svc_safari', name: 'Safari', company: 'apple', category: 'browser', role: 'Navegador oficial do iPhone, iPad e Mac' },
  { id: 'svc_icloud_mail', name: 'iCloud Mail', company: 'apple', category: 'email', role: 'Serviço de email da Apple' },
  { id: 'svc_icloud', name: 'iCloud Drive', company: 'apple', category: 'cloud', role: 'Nuvem da Apple para iPhone e Mac' },

  { id: 'svc_aws', name: 'AWS (Amazon Web Services)', company: 'amazon', category: 'cloud', role: 'Maior nuvem empresarial do mundo (Amazon)' },
  { id: 'svc_prime', name: 'Amazon Prime / Loja', company: 'amazon', category: 'social', role: 'Comércio online e streaming da Amazon' },

  { id: 'svc_gpu', name: 'GPUs NVIDIA (Chips de IA)', company: 'nvidia', category: 'ai', role: 'Processadores gráficos que alimentam a Inteligência Artificial' },
];

export function BigTechSurface({ initials }: SurfaceProps) {
  const sim = useSim();
  const [company, setCompany] = useState<CompanyId | 'all'>('all');
  const [category, setCategory] = useState<CategoryId>('all');
  const [picked, setPicked] = useState<string | null>(null);

  const hl = (id: string) => sim.isActive(id) && HIGHLIGHT;
  const click = (id: string, effect?: () => void) => { if (sim.attempt(id, 'click')) effect?.(); };

  const visible = SERVICES.filter((s) =>
    (company === 'all' || s.company === company) &&
    (category === 'all' || s.category === category),
  );

  return (
    <BrowserWindow tabs={[{ title: 'Comparador Big Tech — TechBuddy', icon: <Globe className="size-4 text-indigo-600" /> }]} url="techbuddy.pt/big-tech" initials={initials} canGoBack={false}>
      <div className="bg-slate-50 text-slate-900 min-h-[460px] p-4 space-y-4">
        {/* Companies row */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">1. Empresas Big Tech</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => click('company:all', () => setCompany('all'))}
              className={cn('px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors', company === 'all' ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-slate-200 hover:bg-slate-100', hl('company:all'))}
            >
              Todas as 6
            </button>
            {COMPANIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => click('company:' + c.id, () => setCompany(c.id))}
                className={cn('inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors', company === c.id ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-slate-200 hover:bg-slate-100', hl('company:' + c.id))}
              >
                {c.logo && <AppLogo app={c.logo} alt="" className="size-4 bg-white rounded p-0.5" />}
                {c.name}
              </button>
            ))}
          </div>
          {company !== 'all' && (
            <p className="mt-2 text-xs text-slate-600 bg-white border border-slate-200 rounded-lg px-3 py-2">
              <strong className="font-semibold">{COMPANIES.find((c) => c.id === company)?.name}:</strong>{' '}
              {COMPANIES.find((c) => c.id === company)?.tagline}
            </p>
          )}
        </div>

        {/* Category filter row */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-2">2. Filtrar por tipo de serviço</p>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => click('cat:' + cat.id, () => setCategory(cat.id))}
                  className={cn('inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-medium', category === cat.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 hover:bg-slate-100', hl('cat:' + cat.id))}
                >
                  <Icon className="size-3.5" /> {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {visible.map((svc) => {
            const comp = COMPANIES.find((c) => c.id === svc.company)!;
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => click('pick:' + svc.id, () => setPicked(svc.id))}
                className={cn(
                  'flex items-start gap-2.5 rounded-xl border bg-white p-3 text-left hover:border-indigo-400 transition-colors',
                  picked === svc.id ? 'border-emerald-500 bg-emerald-50/40' : 'border-slate-200',
                  hl('pick:' + svc.id),
                )}
              >
                <span className="size-9 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center shrink-0">
                  {svc.logo ? <AppLogo app={svc.logo} alt="" className="size-6 object-contain" /> : <Globe className="size-4 text-slate-600" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold truncate">{svc.name}</span>
                    {picked === svc.id && <CheckCircle2 className="size-3.5 text-emerald-600 shrink-0" />}
                  </span>
                  <span className="block text-[11px] text-slate-600 mt-0.5 leading-snug">{svc.role}</span>
                  <span className={cn('inline-block mt-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold', comp.badge)}>{comp.name}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </BrowserWindow>
  );
}
