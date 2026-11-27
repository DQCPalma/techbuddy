import type { ModuleContent } from '../types';

export const facebook: ModuleContent = {
  slug: 'facebook',
  title: 'Facebook',
  description: 'Navega no feed, publica conteúdo, envia mensagens e participa em grupos.',
  logo: 'facebook',
  color: '#1877F2',
  lessons: [
    {
      slug: 'navegar-feed',
      title: 'Navegar no Feed',
      description: 'Aprende a ver e interagir com publicações.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'O **feed de notícias** do Facebook é a página principal onde vês publicações dos teus amigos, páginas que segues e grupos. Funciona como um jornal personalizado.',
        },
        {
          type: 'text',
          content: 'Podes interagir com as publicações de várias formas:\n• **Gosto** (👍) — mostra que gostaste\n• **Comentar** — escreve a tua opinião\n• **Partilhar** — mostra a publicação aos teus amigos',
        },
        {
          type: 'tip',
          content: 'Se vires algo que não gostas, clica nos três pontos (⋯) da publicação e escolhe "Ocultar" ou "Não quero ver isto".',
        },
      ],
      quiz: [
        {
          question: 'O que é o feed de notícias do Facebook?',
          options: [
            'Uma lista de notícias do país',
            'A página com publicações dos amigos e páginas que segues',
            'Um chat privado',
            'A tua lista de contactos',
          ],
          correctIndex: 1,
          explanation: 'O feed de notícias mostra publicações dos teus amigos, páginas e grupos que segues.',
        },
      ],
    },
    {
      slug: 'publicar-conteudo',
      title: 'Publicar Conteúdo',
      description: 'Aprende a criar publicações com texto e fotos.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: 'Podes partilhar o que quiseres no Facebook: textos, fotografias, vídeos, ou simplesmente dizer como te sentes.',
        },
        {
          type: 'text',
          content: 'Para publicar, clica na caixa que diz **"Em que estás a pensar?"** no topo do feed. Escreve o teu texto, adiciona fotos se quiseres, e clica em **Publicar**.',
        },
        {
          type: 'tip',
          content: 'Podes escolher quem vê a tua publicação: Público (todos), Amigos (só amigos), ou Só eu (privado).',
        },
      ],
      quiz: [
        {
          question: 'Quem pode ver as tuas publicações no Facebook?',
          options: [
            'Sempre toda a gente',
            'Depende da configuração de privacidade que escolheres',
            'Só tu',
            'Ninguém',
          ],
          correctIndex: 1,
          explanation: 'Podes controlar quem vê cada publicação: Público, Amigos, ou Só eu.',
        },
      ],
    },
    {
      slug: 'mensagens-grupos',
      title: 'Mensagens e Grupos',
      description: 'Envia mensagens privadas e participa em grupos.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: 'O **Messenger** é o chat do Facebook. Podes enviar mensagens privadas a amigos e familiares, como se fosse um SMS mas grátis.',
        },
        {
          type: 'text',
          content: 'Os **grupos** são comunidades dentro do Facebook. Existem grupos de tudo: receitas, jardinagem, bairros, famílias. Podes juntar-te a grupos e participar nas conversas.',
        },
        {
          type: 'tip',
          content: 'Cuidado com grupos públicos — tudo o que publicares é visível para todos os membros.',
        },
      ],
      quiz: [
        {
          question: 'O que é o Messenger?',
          options: [
            'Um jogo do Facebook',
            'O sistema de mensagens privadas do Facebook',
            'Uma rede social diferente',
            'Um tipo de email',
          ],
          correctIndex: 1,
          explanation: 'O Messenger é o chat do Facebook para enviar mensagens privadas a amigos e familiares.',
        },
      ],
    },
  ],
};
