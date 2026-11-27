import type { ModuleContent } from '../types';

export const spotify: ModuleContent = {
  slug: 'spotify',
  title: 'Spotify',
  description: 'Ouve as tuas músicas favoritas, cria playlists personalizadas e descobre novos artistas.',
  logo: 'spotify',
  color: '#1DB954',
  lessons: [
    {
      slug: 'ouvir-musica',
      title: 'Ouvir Música',
      description: 'Aprende a pesquisar e ouvir músicas no Spotify.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: 'O Spotify é uma aplicação para ouvir música online. Tens milhões de músicas disponíveis — desde fado a música clássica, pop e muito mais!',
        },
        {
          type: 'text',
          content: 'Na versão gratuita, ouves música com anúncios ocasionais. Na versão Premium (paga), não há anúncios e podes ouvir offline.',
        },
        {
          type: 'tip',
          content: 'Usa a barra de pesquisa para encontrar as tuas músicas ou artistas favoritos!',
        },
      ],
      quiz: [
        {
          question: 'O Spotify é gratuito?',
          options: [
            'Não, é sempre pago',
            'Sim, tem uma versão gratuita com anúncios',
            'Só para jovens',
            'Apenas o primeiro mês',
          ],
          correctIndex: 1,
          explanation: 'O Spotify tem uma versão gratuita (com anúncios) e uma versão Premium (paga, sem anúncios).',
        },
      ],
    },
    {
      slug: 'criar-playlists',
      title: 'Criar Playlists',
      description: 'Organiza as tuas músicas favoritas em playlists.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'Uma **playlist** é uma lista de músicas que crias tu. Podes fazer playlists para diferentes momentos: "Músicas para cozinhar", "Fado", "Relaxar".',
        },
        {
          type: 'text',
          content: 'Para criar uma playlist: clica em **"+"** no painel esquerdo → **"Criar playlist"**. Dá-lhe um nome e começa a adicionar músicas.',
        },
      ],
      quiz: [
        {
          question: 'O que é uma playlist?',
          options: ['Um tipo de música', 'Uma lista personalizada de músicas', 'Um artista', 'Um género musical'],
          correctIndex: 1,
          explanation: 'Uma playlist é uma lista de músicas que crias e organizas como quiseres.',
        },
      ],
    },
    {
      slug: 'descobrir-musica',
      title: 'Descobrir Música Nova',
      description: 'O Spotify sugere-te músicas com base nos teus gostos.',
      estimatedTime: 5,
      sections: [
        {
          type: 'text',
          content: 'O Spotify aprende os teus gostos musicais e sugere músicas novas. Quanto mais ouves, melhores são as sugestões!',
        },
        {
          type: 'text',
          content: 'Na página **Início**, encontras playlists personalizadas como **"Descoberta Semanal"** (atualizada todas as segundas-feiras com músicas novas para ti).',
        },
        {
          type: 'tip',
          content: 'Experimenta a playlist "Descoberta Semanal" — é feita especialmente para ti com base no que costumas ouvir!',
        },
      ],
      quiz: [
        {
          question: 'Com que frequência é atualizada a "Descoberta Semanal"?',
          options: ['Todos os dias', 'Todas as segundas-feiras', 'Uma vez por mês', 'Nunca'],
          correctIndex: 1,
          explanation: 'A Descoberta Semanal é atualizada todas as segundas-feiras com músicas novas baseadas nos teus gostos.',
        },
      ],
    },
  ],
};
