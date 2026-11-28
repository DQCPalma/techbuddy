import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'TechBuddy — O teu guia para o mundo digital',
    short_name: 'TechBuddy',
    description: 'Plataforma de aprendizagem digital interativa para adultos. Aprende a usar o computador ao teu ritmo.',
    lang: 'pt-PT',
    start_url: '/',
    display: 'standalone',
    background_color: '#1A1614',
    theme_color: '#F97316',
    categories: ['education'],
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  };
}
