import type { ModuleContent } from '../types';
import { windows11 } from './windows-11';
import { googleChrome } from './google-chrome';
import { outlook } from './outlook';
import { word } from './word';
import { excel } from './excel';
import { googleKeep } from './google-keep';
import { impressora } from './impressora';
import { facebook } from './facebook';
import { instagram } from './instagram';
import { microsoftStore } from './microsoft-store';
import { spotify } from './spotify';
import { ferramentasIa } from './ferramentas-ia';
import { segurancaOnline } from './seguranca-online';

// Order here is the order shown on the home page.
export const MODULES: ModuleContent[] = [
  windows11,
  googleChrome,
  outlook,
  word,
  excel,
  googleKeep,
  impressora,
  facebook,
  instagram,
  microsoftStore,
  spotify,
  ferramentasIa,
  segurancaOnline,
];
