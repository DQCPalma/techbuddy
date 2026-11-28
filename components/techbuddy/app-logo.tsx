import { Globe, Printer, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

// Official app logos live in /public/logos (sources and licences in SOURCES.md).
// Topics without a single brand use a generic lucide icon instead.

interface BrandLogo {
  alt: string;
  src: string;
  /** Variant shown in dark theme, when the brand ships one. */
  darkSrc?: string;
  /** Monochrome black logo: invert it in dark theme. */
  invertInDark?: boolean;
}

interface GenericLogo {
  alt: string;
  icon: LucideIcon;
}

const BRANDS = {
  'windows-11': { alt: 'Logótipo do Windows 11', src: '/logos/windows-11.svg' },
  'google-chrome': { alt: 'Logótipo do Google Chrome', src: '/logos/google-chrome.svg' },
  outlook: { alt: 'Logótipo do Outlook', src: '/logos/outlook.svg' },
  word: { alt: 'Logótipo do Microsoft Word', src: '/logos/word.svg' },
  excel: { alt: 'Logótipo do Microsoft Excel', src: '/logos/excel.svg' },
  'google-keep': { alt: 'Logótipo do Google Keep', src: '/logos/google-keep.svg' },
  facebook: { alt: 'Logótipo do Facebook', src: '/logos/facebook.svg' },
  instagram: { alt: 'Logótipo do Instagram', src: '/logos/instagram.svg' },
  'microsoft-store': {
    alt: 'Logótipo da Microsoft Store',
    src: '/logos/microsoft-store.svg',
    darkSrc: '/logos/microsoft-store-dark.svg',
  },
  spotify: { alt: 'Logótipo do Spotify', src: '/logos/spotify.svg' },
  'file-explorer': { alt: 'Ícone do Explorador de Ficheiros', src: '/logos/file-explorer.svg' },
  'microsoft-edge': { alt: 'Logótipo do Microsoft Edge', src: '/logos/microsoft-edge.svg' },
  chatgpt: { alt: 'Logótipo do ChatGPT', src: '/logos/chatgpt.svg', invertInDark: true },
  gemini: { alt: 'Logótipo do Google Gemini', src: '/logos/gemini.svg' },
  copilot: { alt: 'Logótipo do Microsoft Copilot', src: '/logos/copilot.svg' },
  gmail: { alt: 'Logótipo do Gmail', src: '/logos/gmail.svg' },
  google: { alt: 'Logótipo da Google', src: '/logos/google.svg' },
  youtube: { alt: 'Logótipo do YouTube', src: '/logos/youtube.svg' },
  whatsapp: { alt: 'Logótipo do WhatsApp', src: '/logos/whatsapp.svg' },
  zoom: { alt: 'Logótipo do Zoom', src: '/logos/zoom.svg' },
  netflix: { alt: 'Logótipo do Netflix', src: '/logos/netflix.svg' },
  onedrive: { alt: 'Logótipo do Microsoft OneDrive', src: '/logos/onedrive.svg' },
} satisfies Record<string, BrandLogo>;

const GENERIC = {
  printer: { alt: 'Ícone de impressora', icon: Printer },
  'ai-tools': { alt: 'Ícone de inteligência artificial', icon: Sparkles },
  security: { alt: 'Ícone de segurança', icon: ShieldCheck },
  'big-tech': { alt: 'Ícone Big Tech', icon: Globe },
} satisfies Record<string, GenericLogo>;

export type AppLogoKey = keyof typeof BRANDS | keyof typeof GENERIC;

interface AppLogoProps {
  app: AppLogoKey;
  className?: string;
  /** Override the pt-PT alt text. Pass '' when a visible label already names the app. */
  alt?: string;
  /** Colour of the generic icons (e.g. the module colour). Brand logos ignore it. */
  color?: string;
}

export function AppLogo({ app, className, alt, color }: AppLogoProps) {
  if (app in GENERIC) {
    const { icon: Icon, alt: defaultAlt } = GENERIC[app as keyof typeof GENERIC];
    const label = alt ?? defaultAlt;
    return (
      <Icon
        // Module colours are tuned for light backgrounds; lift them on dark ones.
        className={cn('shrink-0 dark:brightness-150', className)}
        style={color ? { color } : undefined}
        strokeWidth={2.25}
        role={label ? 'img' : undefined}
        aria-label={label || undefined}
        aria-hidden={label ? undefined : true}
      />
    );
  }

  const logo: BrandLogo = BRANDS[app as keyof typeof BRANDS];
  const label = alt ?? logo.alt;
  const base = cn('shrink-0 object-contain select-none', logo.invertInDark && 'dark:invert', className);

  /* eslint-disable @next/next/no-img-element -- small static SVGs; next/image adds nothing here */
  if (logo.darkSrc) {
    return (
      <>
        <img src={logo.src} alt={label} draggable={false} className={cn(base, 'dark:hidden')} />
        <img src={logo.darkSrc} alt={label} draggable={false} className={cn(base, 'hidden dark:block')} />
      </>
    );
  }
  return <img src={logo.src} alt={label} draggable={false} className={base} />;
  /* eslint-enable @next/next/no-img-element */
}
