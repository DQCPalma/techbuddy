import type { MetadataRoute } from 'next';
import { getModules } from '@/content';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/perguntas` },
    ...getModules().flatMap((m) => [
      { url: `${SITE_URL}/modulo/${m.slug}` },
      { url: `${SITE_URL}/modulo/${m.slug}/treino` },
      ...m.lessons.map((l) => ({ url: `${SITE_URL}/modulo/${m.slug}/licao/${l.slug}` })),
    ]),
  ];
}
