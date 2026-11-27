import type { ModuleContent } from '../types';

export const instagram: ModuleContent = {
  slug: 'instagram',
  title: 'Instagram',
  description: 'Vê stories, segue contas interessantes, publica fotos e envia mensagens diretas.',
  logo: 'instagram',
  color: '#E4405F',
  lessons: [
    {
      slug: 'ver-stories',
      title: 'Ver Stories e Feed',
      description: 'Aprende a navegar no Instagram.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: 'O Instagram é uma rede social focada em **fotografias e vídeos**. O feed mostra publicações das pessoas que segues.',
        },
        {
          type: 'text',
          content: 'As **Stories** são publicações que desaparecem após 24 horas. Aparecem em círculos coloridos no topo do ecrã. Clica num círculo para ver a story.',
        },
        {
          type: 'tip',
          content: 'Para avançar uma story, toca no lado direito do ecrã. Para voltar atrás, toca no lado esquerdo.',
        },
      ],
      quiz: [
        {
          question: 'Quanto tempo dura uma story no Instagram?',
          options: ['Para sempre', '1 hora', '24 horas', '1 semana'],
          correctIndex: 2,
          explanation: 'As stories desaparecem automaticamente após 24 horas.',
        },
      ],
    },
    {
      slug: 'seguir-contas',
      title: 'Seguir Contas',
      description: 'Encontra e segue contas interessantes.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'No Instagram, **seguir** alguém significa que as publicações dessa pessoa aparecerão no teu feed. Podes seguir amigos, famílias, páginas de receitas, jardinagem, etc.',
        },
        {
          type: 'text',
          content: 'Para encontrar contas: usa a **lupa** (🔍) na parte inferior. Pesquisa por nome ou tema. Clica em **Seguir** no perfil da conta.',
        },
        {
          type: 'tip',
          content: 'Não precisas de seguir quem não conheces. Segue apenas contas que te interessam!',
        },
      ],
      quiz: [
        {
          question: 'O que significa "seguir" alguém no Instagram?',
          options: [
            'Enviar-lhe uma mensagem',
            'Ver as publicações dessa pessoa no teu feed',
            'Bloquear essa pessoa',
            'Partilhar as tuas fotos',
          ],
          correctIndex: 1,
          explanation: 'Seguir alguém faz com que as publicações dessa conta apareçam no teu feed.',
        },
      ],
    },
    {
      slug: 'mensagens-diretas',
      title: 'Mensagens Diretas',
      description: 'Envia mensagens privadas no Instagram.',
      estimatedTime: 5,
      sections: [
        {
          type: 'text',
          content: 'As **mensagens diretas** (DMs) são mensagens privadas dentro do Instagram. Podes enviar textos, fotos e vídeos.',
        },
        {
          type: 'text',
          content: 'Para aceder às mensagens, clica no ícone do **avião de papel** (✉️) no canto superior direito do feed.',
        },
      ],
      quiz: [
        {
          question: 'As mensagens diretas são visíveis para todos?',
          options: [
            'Sim, todos podem ver',
            'Não, são privadas entre os participantes',
            'Depende da configuração',
            'Sim, se tiveres conta pública',
          ],
          correctIndex: 1,
          explanation: 'As mensagens diretas são privadas — só tu e o destinatário as podem ver.',
        },
      ],
    },
  ],
};
