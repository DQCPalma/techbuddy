import type { SimScenario } from '../types';

const HELP_REACT = { label: 'Comentar, Gostar ou Reagir no Facebook', url: 'https://pt-pt.facebook.com/help/1624177224568554', kind: 'article' as const };
const HELP_POST = { label: 'Publicar no Facebook', url: 'https://pt-pt.facebook.com/help/120939471321735', kind: 'article' as const };
const HELP_FRIENDS = { label: 'Adição de amigos no Facebook', url: 'https://pt-pt.facebook.com/help/1540345696275090', kind: 'article' as const };
const HELP_FB = { label: 'Centro de Ajuda do Facebook', url: 'https://pt-pt.facebook.com/help/', kind: 'article' as const };

// FACEBOOK — 10 cenários reais, do mais básico ao mais difícil.
export const facebook: SimScenario[] = [
  {
    id: 'fb-1', app: 'facebook', difficulty: 1,
    title: 'Gostar de publicações',
    goal: 'Vê o que os teus amigos publicaram e mostra que gostaste.',
    help: [HELP_REACT],
    steps: [
      { instruction: 'Clica em **Gosto** na publicação da **Maria Fernanda**.', hint: 'O botão com o polegar para cima, por baixo da publicação dela.', target: 'like:p1', action: 'click', success: 'Boa! A Maria vai ver que gostaste.' },
      { instruction: 'Agora dá **Gosto** na publicação do **Rancho Folclórico**.', hint: 'O botão do polegar da segunda publicação.', target: 'like:p2', action: 'click', success: 'Perfeito! Já sabes dar "gosto".' },
    ],
  },
  {
    id: 'fb-2', app: 'facebook', difficulty: 1,
    title: 'Publicar uma mensagem',
    goal: 'Escreve uma publicação para cumprimentar os teus amigos.',
    help: [HELP_POST],
    steps: [
      { instruction: 'Clica na caixa **Em que estás a pensar?** no topo da página.', hint: 'A caixa arredondada no topo, ao lado das tuas iniciais.', target: 'btn:openpost', action: 'click', success: 'Abriu-se a janela "Criar publicação".' },
      { instruction: 'Escreve a tua mensagem: **Bom dia a todos!**', hint: 'Escreve no espaço grande da janela "Criar publicação".', target: 'field:post', action: 'type', expectText: 'bom dia', success: 'Mensagem escrita.' },
      { instruction: 'Clica em **Publicar** para partilhar.', hint: 'O botão azul "Publicar" no fundo da janela.', target: 'btn:publish', action: 'click', success: 'Publicaste! Os teus amigos já podem ver.' },
    ],
  },
  {
    id: 'fb-3', app: 'facebook', difficulty: 2,
    title: 'Comentar uma publicação',
    goal: 'Deixa um comentário simpático na publicação da Maria Fernanda.',
    help: [HELP_REACT],
    steps: [
      { instruction: 'Clica em **Comentar** na publicação da **Maria Fernanda**.', hint: 'O botão do meio, com um balãozinho de conversa.', target: 'comment:p1', action: 'click', success: 'Abriu-se a caixa para escreveres.' },
      { instruction: 'Escreve o teu comentário: **Que lindo!**', hint: 'A caixa que apareceu por baixo da publicação.', target: 'field:comment', action: 'type', expectText: 'lindo', success: 'Comentário escrito.' },
      { instruction: 'Clica no botão **Enviar** (a seta azul).', hint: 'O botão azul redondo ao lado da caixa.', target: 'btn:sendcomment', action: 'click', success: 'Comentário publicado!' },
    ],
  },
  {
    id: 'fb-4', app: 'facebook', difficulty: 2,
    title: 'Aceitar um pedido de amizade',
    goal: 'O João Carvalho, um conhecido teu, quer ser teu amigo. Aceita o pedido.',
    help: [HELP_FRIENDS],
    data: { friendRequest: true },
    steps: [
      { instruction: 'Vê os teus pedidos de amizade clicando no ícone de **Amigos**.', hint: 'O ícone com duas pessoas, no topo da página.', target: 'nav:friends', action: 'click', success: 'Estás a ver os pedidos de amizade.' },
      { instruction: 'Clica em **Confirmar** no pedido do **João Carvalho**.', hint: 'O botão azul "Confirmar" na caixa do pedido de amizade.', target: 'btn:acceptfriend', action: 'click', success: 'Boa! Agora são amigos no Facebook.' },
    ],
  },
  {
    id: 'fb-5', app: 'facebook', difficulty: 1,
    title: 'Ver as notificações',
    goal: 'Vê se tens novidades e depois volta ao início.',
    help: [HELP_FB],
    steps: [
      { instruction: 'Clica no sino das **Notificações**.', hint: 'O botão redondo com um sino, no canto superior direito.', target: 'nav:notifications', action: 'click', success: 'Abriu-se a lista das tuas notificações.' },
      { instruction: 'Volta ao **Início** para ver as publicações.', hint: 'O ícone da casinha, no topo ao centro.', target: 'nav:home', action: 'click', success: 'Voltaste ao início!' },
    ],
  },
  {
    id: 'fb-6', app: 'facebook', difficulty: 2,
    title: 'Partilhar uma publicação',
    goal: 'Gostaste da publicação do Rancho sobre a festa. Partilha-a com os teus amigos.',
    help: [HELP_POST],
    steps: [
      { instruction: 'Clica em **Partilhar** na publicação do **Rancho Folclórico**.', hint: 'O botão à direita, com uma seta.', target: 'share:p2', action: 'click', success: 'Abriu-se o menu de partilha.' },
      { instruction: 'Clica em **Partilhar agora (Amigos)**.', hint: 'A opção que apareceu por cima do botão Partilhar.', target: 'btn:sharenow', action: 'click', success: 'Partilhaste a publicação com os teus amigos!' },
    ],
  },
  {
    id: 'fb-7', app: 'facebook', difficulty: 2,
    title: 'Procurar um amigo',
    goal: 'Queres ver as publicações da Maria. Procura o nome dela.',
    help: [HELP_FB],
    steps: [
      { instruction: 'Clica na barra **Pesquisar no Facebook** e escreve: **Maria**', hint: 'A barra cinzenta no canto superior esquerdo, com uma lupa.', target: 'search', action: 'type', expectText: 'maria', success: 'Nome escrito na pesquisa.' },
      { instruction: 'Carrega na tecla **Enter** para pesquisar.', hint: 'Carrega na tecla Enter para ver os resultados.', target: 'search', action: 'key', key: 'Enter', success: 'A mostrar resultados para "Maria"!' },
      { instruction: 'Volta ao **Início**.', hint: 'O ícone da casinha, no topo ao centro.', target: 'nav:home', action: 'click', success: 'Já sabes procurar pessoas!' },
    ],
  },
  {
    id: 'fb-8', app: 'facebook', difficulty: 1,
    title: 'Recusar um pedido de um desconhecido',
    goal: 'Recebeste um pedido de alguém que não conheces. O mais seguro é recusar.',
    help: [HELP_FRIENDS],
    data: { friendRequest: true },
    steps: [
      { instruction: 'Vê o pedido clicando no ícone de **Amigos**.', hint: 'O ícone com duas pessoas, no topo.', target: 'nav:friends', action: 'click', success: 'Estás a ver o pedido.' },
      { instruction: 'Como não conheces a pessoa, clica em **Eliminar**.', hint: 'O botão cinzento "Eliminar". Se não conheces alguém, é mais seguro recusar.', target: 'btn:declinefriend', action: 'click', success: 'Boa decisão! Recusar desconhecidos é o mais seguro.' },
    ],
  },
  {
    id: 'fb-9', app: 'facebook', difficulty: 3,
    title: 'Publicar e comentar',
    goal: 'Escreve uma publicação e depois comenta na publicação de uma amiga.',
    help: [HELP_POST, HELP_REACT],
    steps: [
      { instruction: 'Clica em **Em que estás a pensar?** no topo.', hint: 'A caixa arredondada por cima das publicações.', target: 'btn:openpost', action: 'click', success: 'Janela de publicação aberta.' },
      { instruction: 'Escreve: **Saudades de todos!**', hint: 'No espaço grande da janela.', target: 'field:post', action: 'type', expectText: 'saudades', success: 'Mensagem escrita.' },
      { instruction: 'Clica em **Publicar**.', hint: 'O botão azul "Publicar".', target: 'btn:publish', action: 'click', success: 'Publicado!' },
      { instruction: 'Agora clica em **Comentar** na publicação da **Maria Fernanda**.', hint: 'O botão do meio, com o balãozinho.', target: 'comment:p1', action: 'click', success: 'Caixa de comentário aberta.' },
      { instruction: 'Escreve: **Abraço grande**', hint: 'A caixa que apareceu por baixo da publicação.', target: 'field:comment', action: 'type', expectText: 'abraco', success: 'Comentário escrito.' },
      { instruction: 'Clica em **Enviar** (a seta azul).', hint: 'O botão azul redondo ao lado da caixa.', target: 'btn:sendcomment', action: 'click', success: 'Excelente! Publicaste e comentaste.' },
    ],
  },
  {
    id: 'fb-10', app: 'facebook', difficulty: 3,
    title: 'Interagir com os amigos',
    goal: 'Dá gosto, comenta e mostra carinho às publicações dos teus amigos.',
    help: [HELP_REACT],
    steps: [
      { instruction: 'Dá **Gosto** na publicação da **Maria Fernanda**.', hint: 'O botão do polegar na primeira publicação.', target: 'like:p1', action: 'click', success: 'Gostaste!' },
      { instruction: 'Clica em **Comentar** nessa mesma publicação.', hint: 'O botão do meio, com o balãozinho.', target: 'comment:p1', action: 'click', success: 'Caixa de comentário aberta.' },
      { instruction: 'Escreve: **Parabéns!**', hint: 'A caixa que apareceu por baixo da publicação.', target: 'field:comment', action: 'type', expectText: 'parabens', success: 'Comentário escrito.' },
      { instruction: 'Clica em **Enviar** (a seta azul).', hint: 'O botão azul redondo ao lado da caixa.', target: 'btn:sendcomment', action: 'click', success: 'Comentário publicado!' },
      { instruction: 'Para terminar, dá **Gosto** na publicação do **Rancho Folclórico**.', hint: 'O botão do polegar na segunda publicação.', target: 'like:p2', action: 'click', success: 'Fantástico! Já interages como um profissional.' },
    ],
  },
];
