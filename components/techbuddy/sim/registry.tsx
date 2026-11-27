'use client';

import type { ComponentType } from 'react';
import type { SimApp, SurfaceProps } from '@/lib/sim/types';
import { OutlookSurface } from './surfaces/outlook';
import { ExplorerSurface } from './surfaces/explorer';
import { ChromeSurface } from './surfaces/chrome';
import { WordSurface } from './surfaces/word';
import { ExcelSurface } from './surfaces/excel';
import { KeepSurface } from './surfaces/keep';
import { PrinterSurface } from './surfaces/printer';
import { FacebookSurface } from './surfaces/facebook';
import { InstagramSurface } from './surfaces/instagram';
import { StoreSurface } from './surfaces/store';
import { SpotifySurface } from './surfaces/spotify';
import { AiSurface } from './surfaces/ai';
import { SecuritySurface } from './surfaces/security';
import { FallbackSurface } from './surfaces/fallback';

const surfaces: Partial<Record<SimApp, ComponentType<SurfaceProps>>> = {
  outlook: OutlookSurface,
  explorer: ExplorerSurface,
  chrome: ChromeSurface,
  word: WordSurface,
  excel: ExcelSurface,
  keep: KeepSurface,
  printer: PrinterSurface,
  facebook: FacebookSurface,
  instagram: InstagramSurface,
  store: StoreSurface,
  spotify: SpotifySurface,
  ai: AiSurface,
  security: SecuritySurface,
};

export function getSurface(app: SimApp): ComponentType<SurfaceProps> {
  return surfaces[app] ?? FallbackSurface;
}
