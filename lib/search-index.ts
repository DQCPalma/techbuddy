import { getModules, GLOSSARY } from '@/content';
import { getScenarios } from '@/lib/sim/scenarios';
import { normalize, type SearchDoc } from './search';

const strip = (s: string) => s.replace(/\*+/g, '').replace(/\n/g, ' ');

export function buildSearchIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];
  for (const m of getModules()) {
    for (const l of m.lessons) {
      docs.push({
        kind: 'lesson',
        title: l.title,
        context: m.title,
        snippet: l.description,
        href: `/modulo/${m.slug}/licao/${l.slug}`,
        t: normalize(l.title),
        b: normalize(`${m.title} ${l.description} ${l.sections.map((s) => s.content).join(' ')}`),
      });
    }
    for (const s of getScenarios(m.slug)) {
      docs.push({
        kind: 'training',
        title: s.title,
        context: m.title,
        snippet: strip(s.goal),
        href: `/modulo/${m.slug}/treino?cenario=${encodeURIComponent(s.id)}`,
        t: normalize(s.title),
        b: normalize(`${m.title} ${s.goal} ${s.steps.map((st) => st.instruction).join(' ')}`),
      });
    }
  }
  for (const g of GLOSSARY) {
    docs.push({ kind: 'glossary', title: g.term, context: g.category, snippet: g.definition, t: normalize(g.term), b: normalize(g.definition) });
  }
  return docs;
}

