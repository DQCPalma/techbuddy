import type { ModuleContent } from '../types';

export const youtube: ModuleContent = {
  slug: 'youtube',
  title: 'YouTube',
  description: 'Procura vídeos de receitas, música e tutoriais, ativa legendas, subscreve canais e guarda vídeos para ver mais tarde.',
  logo: 'youtube',
  color: '#FF0000',
  lessons: [
    {
      slug: 'procurar-ver-videos',
      title: 'Procurar e Ver Vídeos',
      description: 'Aprende a encontrar vídeos sobre qualquer tema no YouTube.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'O **YouTube** (da Google) é a maior plataforma de vídeos do mundo. Podes ver receitas de cozinha, concertos de fado, notícias, aulas de ginástica ou explicações passo a passo sobre como fazer quase tudo.',
        },
        {
          type: 'text',
          content: 'Para encontrar um vídeo: clica na barra **Pesquisar** no topo da página, escreve o que procuras (por exemplo, *"receita bolo de laranja"*) e carrega na tecla **Enter**.',
        },
        {
          type: 'tip',
          content: 'Os vídeos no YouTube são gratuitos. Às vezes aparece um anúncio curto antes do vídeo — espera alguns segundos e clica em "Ignorar".',
        },
      ],
      quiz: [
        {
          question: 'Como confirmas uma pesquisa na barra do YouTube?',
          options: [
            'Fechas o navegador',
            'Carregas na tecla Enter ou na lupa de pesquisa',
            'Clicas no botão direito do rato',
            'Escreves e esperas sem carregar em nada',
          ],
          correctIndex: 1,
          explanation: 'Depois de escreveres o tema na barra Pesquisar, carrega em Enter ou na lupa para ver os resultados.',
        },
      ],
    },
    {
      slug: 'controlar-leitor-legendas',
      title: 'Controlar o Leitor, Som e Legendas',
      description: 'Pausa, ativa legendas (CC), controla o volume e vê em ecrã inteiro.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'Por baixo da imagem do vídeo encontras os controlos principais do leitor: **Pausa / Reproduzir** (para parar e continuar), **Som** (ícone da coluna, para silenciar ou aumentar o volume), **Legendas (CC)** (mostra o texto do que estão a dizer) e **Ecrã inteiro** (para ver o vídeo a ocupar o ecrã todo).',
        },
        {
          type: 'tip',
          content: 'Para sair do ecrã inteiro a qualquer momento, carrega na tecla **Esc** (no canto superior esquerdo do teclado) ou clica novamente no ícone de ecrã inteiro.',
        },
      ],
      quiz: [
        {
          question: 'Para que serve o botão "CC" no leitor do YouTube?',
          options: [
            'Para apagar o vídeo',
            'Para ativar ou desativar as legendas',
            'Para enviar um email',
            'Para mudar a cor do ecrã',
          ],
          correctIndex: 1,
          explanation: 'O botão CC ativa e desativa as legendas, muito útil para perceber melhor o que é dito ou ver vídeos noutras línguas.',
        },
      ],
    },
    {
      slug: 'subscrever-guardar-videos',
      title: 'Subscrever Canais e Guardar Vídeos',
      description: 'Segue os teus canais favoritos e guarda vídeos na lista Ver mais tarde.',
      estimatedTime: 5,
      sections: [
        {
          type: 'text',
          content: 'Quando gostas muito de um canal (por exemplo, um canal de culinária ou jardinagem), podes clicar em **Subscrever**. Subscrever no YouTube é **gratuito** — serve apenas para o YouTube te mostrar os novos vídeos desse canal.',
        },
        {
          type: 'text',
          content: 'Também podes clicar em **Gosto** (polegar para cima), **Partilhar** (para copiar a ligação e enviar à família) ou **Guardar** para juntar o vídeo à tua lista **Ver mais tarde**.',
        },
      ],
      quiz: [
        {
          question: 'Subscrever um canal no YouTube tem algum custo?',
          options: [
            'Sim, cobra por mês',
            'Não, subscrever canais é totalmente gratuito',
            'Só os primeiros dois canais são grátis',
            'Cobra por cada vídeo visto',
          ],
          correctIndex: 1,
          explanation: 'Subscrever um canal no YouTube é gratuito e serve para acompanhares facilmente os novos vídeos desse criador.',
        },
      ],
    },
  ],
};
