// Local search over lessons, trainings and glossary, run in the browser.
// The index is built on the server by lib/search-index.ts. No AI needed.

export interface SearchDoc {
  kind: 'lesson' | 'training' | 'glossary';
  title: string;
  /** Module name, or the glossary category. */
  context: string;
  snippet: string;
  href?: string;
  /** Normalised text: title, then the rest. */
  t: string;
  b: string;
}

export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\*+/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Words too common to help ranking.
const STOP = new Set(
  'a o as os um uma uns umas de do da dos das em no na nos nas por para com sem e ou que como quando onde qual quais porque eu tu me te se meu minha teu tua faco faz fazer posso pode consigo quero ser estar ha tem ter isto isso esse essa este esta ao aos mais muito'.split(' '),
);

export function queryTerms(query: string): string[] {
  const words = normalize(query)
    .split(' ')
    .filter((w) => w.length > 1 && !STOP.has(w));
  return [...new Set(words)];
}

/** Ranked results: title matches weigh most, whole words more than prefixes. */
export function search(docs: SearchDoc[], query: string, limit = 8): SearchDoc[] {
  const terms = queryTerms(query);
  if (!terms.length) return [];
  const normalizedQuery = normalize(query);
  const scored = docs
    .map((d) => {
      let score = 0;
      let matched = 0;
      for (const w of terms) {
        const stem = w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w;
        const match = new RegExp(`(?:^| )${stem}s?(?: |$)`);
        const inTitle = match.test(d.t);
        const inBody = match.test(d.b);
        if (inTitle || inBody) matched++;
        if (inTitle) score += 7;
        if (inBody) score += 1;
      }
      // Prefer documents that match most of the words.
      score *= matched / terms.length;
      if (d.t === normalizedQuery) score += 10;
      return { d, score };
    })
    .filter((x) => x.score >= 1)
    .sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.d);
}
