import type { Metadata } from 'next';
import { buildSearchIndex } from '@/lib/search-index';
import { PerguntasClient } from './_components/perguntas-client';

export const metadata: Metadata = {
  title: 'Perguntas — TechBuddy',
  description: 'Pesquisa nas lições e treinos do TechBuddy, ou faz qualquer pergunta sobre computadores e internet ao assistente.',
};

export default function PerguntasPage() {
  return <PerguntasClient index={buildSearchIndex()} />;
}
