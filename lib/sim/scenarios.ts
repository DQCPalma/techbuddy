import type { SimScenario } from './types';
import { outlook } from './data/outlook';
import { explorer } from './data/explorer';
import { chrome } from './data/chrome';
import { word } from './data/word';
import { excel } from './data/excel';
import { keep } from './data/keep';
import { printer } from './data/printer';
import { facebook } from './data/facebook';
import { instagram } from './data/instagram';
import { store } from './data/store';
import { spotify } from './data/spotify';
import { ai } from './data/ai';
import { security } from './data/security';
import { youtube } from './data/youtube';
import { onedrive } from './data/onedrive';
import { bigTech } from './data/big-tech';

// Training scenarios per course module (module slug -> scenarios).
const BY_MODULE: Record<string, SimScenario[]> = {
  outlook,
  'windows-11': explorer,
  'google-chrome': chrome,
  word,
  excel,
  'google-keep': keep,
  impressora: printer,
  facebook,
  instagram,
  'microsoft-store': store,
  spotify,
  'ferramentas-ia': ai,
  'seguranca-online': security,
  youtube,
  onedrive,
  'big-tech': bigTech,
};

export function getScenarios(moduleSlug: string): SimScenario[] {
  return BY_MODULE[moduleSlug] ?? [];
}

export function hasScenarios(moduleSlug: string): boolean {
  return (BY_MODULE[moduleSlug]?.length ?? 0) > 0;
}
