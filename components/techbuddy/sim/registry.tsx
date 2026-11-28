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
import { YoutubeSurface } from './surfaces/youtube';
import { OneDriveSurface } from './surfaces/onedrive';
import { BigTechSurface } from './surfaces/big-tech';
import { Win11DesktopSurface } from './surfaces/win11-desktop';
import { FallbackSurface } from './surfaces/fallback';

export { FallbackSurface };

export const SURFACES: Partial<Record<SimApp, ComponentType<SurfaceProps>>> = {
  outlook: OutlookSurface,
  explorer: ExplorerSurface,
  'win11-desktop': Win11DesktopSurface,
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
  youtube: YoutubeSurface,
  onedrive: OneDriveSurface,
  'big-tech': BigTechSurface,
};
