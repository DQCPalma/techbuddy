import type { SimScenario } from '../types';

const HELP_IG = { label: 'Centro de Ajuda do Instagram', url: 'https://help.instagram.com/?locale=pt_PT', kind: 'article' as const };
const HELP_POST = { label: 'Partilhar fotos no Instagram', url: 'https://help.instagram.com/442418472487929?locale=pt_PT', kind: 'article' as const };
const HELP_STORIES = { label: 'Histórias do Instagram', url: 'https://help.instagram.com/1660923094227526?locale=pt_PT', kind: 'article' as const };

// INSTAGRAM — 10 cenários reais, do mais básico ao mais difícil.
export const instagram: SimScenario[] = [
  {
    id: 'ig-1', app: 'instagram', difficulty: 1,
    title: 'Gostar de fotografias',
    goal: 'Vê as fotos dos teus familiares e mostra que gostaste.',
    help: [HELP_IG],
    steps: [
      { instruction: 'Clica no **coração** da foto da **neta_sofia**.', hint: 'O coração por baixo da primeira fotografia.', target: 'like:f1', action: 'click', success: 'Boa! Gostaste da foto da tua neta.' },
      { instruction: 'Agora dá gosto na foto de **viagens_portugal**.', hint: 'O coração por baixo da segunda fotografia.', target: 'like:f2', action: 'click', success: 'Perfeito! Já sabes dar "gosto".' },
    ],
  },
  {
    id: 'ig-2', app: 'instagram', difficulty: 1,
    title: 'Gostar com dois cliques',
    goal: 'No Instagram também podes gostar fazendo dois cliques seguidos na foto.',
    help: [HELP_IG],
    steps: [
      { instruction: 'Faz **dois cliques seguidos** na foto da **neta_sofia**.', hint: 'Clica duas vezes rápido em cima da própria fotografia (não no coração).', target: 'photo:f1', action: 'dblclick', success: 'Viste o coração a aparecer? Gostaste!' },
      { instruction: 'Agora dá gosto na foto de **viagens_portugal** usando o **coração**.', hint: 'O coração por baixo da segunda foto.', target: 'like:f2', action: 'click', success: 'Boa! Há duas formas de gostar.' },
    ],
  },
  {
    id: 'ig-3', app: 'instagram', difficulty: 1,
    title: 'Ver uma história',
    goal: 'As histórias são fotos e vídeos que desaparecem ao fim de um dia. Vê uma e depois fecha-a.',
    help: [HELP_STORIES],
    steps: [
      { instruction: 'Clica na **história** da **neta_sofia** no topo.', hint: 'O círculo colorido em cima, onde diz "neta_sofia".', target: 'story:s1', action: 'click', success: 'Estás a ver a história!' },
      { instruction: 'Fecha a história clicando no **×** no canto superior direito.', hint: 'A cruz branca no canto superior direito do fundo escuro.', target: 'btn:closestory', action: 'click', success: 'Voltaste ao início!' },
    ],
  },
  {
    id: 'ig-4', app: 'instagram', difficulty: 2,
    title: 'Comentar uma fotografia',
    goal: 'Deixa um comentário simpático na foto da tua neta.',
    help: [HELP_IG],
    steps: [
      { instruction: 'Clica no **balãozinho** de comentário da foto da **neta_sofia**.', hint: 'O ícone de conversa por baixo da primeira foto.', target: 'comment:f1', action: 'click', success: 'Caixa de comentário aberta.' },
      { instruction: 'Escreve: **Linda!**', hint: 'A caixa de texto que apareceu.', target: 'field:comment', action: 'type', expectText: 'linda', success: 'Comentário escrito.' },
      { instruction: 'Clica em **Publicar**.', hint: 'O botão azul "Publicar" ao lado da caixa.', target: 'btn:sendcomment', action: 'click', success: 'Comentário publicado!' },
    ],
  },
  {
    id: 'ig-5', app: 'instagram', difficulty: 2,
    title: 'Gostar e guardar uma foto',
    goal: 'Gostaste de uma foto de viagem. Dá gosto e guarda-a para veres mais tarde.',
    help: [HELP_IG],
    steps: [
      { instruction: 'Dá **Gosto** na foto de **viagens_portugal**.', hint: 'O coração por baixo da segunda foto.', target: 'like:f2', action: 'click', success: 'Gostaste!' },
      { instruction: 'Agora **Guarda** a foto clicando no ícone da bandeirinha.', hint: 'O ícone de marcador/bandeira, à direita por baixo da foto.', target: 'save:f2', action: 'click', success: 'Guardada! Podes voltar a vê-la quando quiseres.' },
    ],
  },
  {
    id: 'ig-6', app: 'instagram', difficulty: 1,
    title: 'Explorar o menu lateral',
    goal: 'Aprende a usar o menu da esquerda do Instagram.',
    help: [HELP_IG],
    steps: [
      { instruction: 'Clica em **Pesquisar** no menu da esquerda.', hint: 'O ícone da lupa, na coluna da esquerda.', target: 'nav:search', action: 'click', success: 'Abriu-se o painel de pesquisa.' },
      { instruction: 'Volta ao **Início**.', hint: 'O ícone da casinha, no topo do menu da esquerda.', target: 'nav:home', action: 'click', success: 'Voltaste ao início!' },
    ],
  },
  {
    id: 'ig-7', app: 'instagram', difficulty: 2,
    title: 'Procurar um tema',
    goal: 'Queres ver fotos de viagens. Procura por esse tema.',
    help: [HELP_IG],
    steps: [
      { instruction: 'Clica em **Pesquisar** no menu da esquerda.', hint: 'O ícone de lupa na coluna da esquerda.', target: 'nav:search', action: 'click', success: 'Abriu-se o painel de pesquisa.' },
      { instruction: 'Escreve na barra de pesquisa: **viagens**', hint: 'A caixa "Pesquisar" que apareceu ao lado do menu.', target: 'search', action: 'type', expectText: 'viagens', success: 'Encontraste publicações sobre viagens!' },
      { instruction: 'Volta ao **Início**.', hint: 'O ícone da casinha, no menu da esquerda.', target: 'nav:home', action: 'click', success: 'Já sabes procurar temas!' },
    ],
  },
  {
    id: 'ig-8', app: 'instagram', difficulty: 2,
    title: 'Gostar e partilhar',
    goal: 'Gostaste da foto da tua neta. Dá gosto e partilha com a família.',
    help: [HELP_IG],
    steps: [
      { instruction: 'Dá **Gosto** na foto da **neta_sofia**.', hint: 'O coração por baixo da primeira foto.', target: 'like:f1', action: 'click', success: 'Gostaste!' },
      { instruction: 'Agora **Partilha** a foto (o ícone do avião de papel).', hint: 'O ícone em forma de avião de papel, por baixo da foto.', target: 'share:f1', action: 'click', success: 'Partilhaste a foto!' },
    ],
  },
  {
    id: 'ig-9', app: 'instagram', difficulty: 3,
    title: 'Publicar uma fotografia',
    goal: 'Vais publicar uma foto tua com uma legenda.',
    help: [HELP_POST],
    steps: [
      { instruction: 'Clica em **Criar** (o **+**) no menu da esquerda.', hint: 'O ícone com o sinal de mais, na coluna da esquerda.', target: 'nav:add', action: 'click', success: 'Abriu-se a janela "Criar nova publicação".' },
      { instruction: 'Clica em **Selecionar do computador**.', hint: 'O botão azul no centro da janela.', target: 'btn:selectphoto', action: 'click', success: 'Foto escolhida.' },
      { instruction: 'Escreve uma legenda: **Dia feliz**', hint: 'A caixa de texto por baixo da fotografia.', target: 'field:caption', action: 'type', expectText: 'dia', success: 'Legenda escrita.' },
      { instruction: 'Clica em **Partilhar** para publicar.', hint: 'O botão azul "Partilhar" no fundo da janela.', target: 'btn:sharepost', action: 'click', success: 'Fantástico! Publicaste a tua primeira foto.' },
    ],
  },
  {
    id: 'ig-10', app: 'instagram', difficulty: 3,
    title: 'Interagir por completo',
    goal: 'Mostra carinho na foto da tua neta: gosta, comenta e guarda.',
    help: [HELP_IG],
    steps: [
      { instruction: 'Faz **dois cliques** na foto da **neta_sofia** para gostares.', hint: 'Clica duas vezes rápido em cima da fotografia.', target: 'photo:f1', action: 'dblclick', success: 'Gostaste!' },
      { instruction: 'Clica no **balãozinho** de comentário dessa foto.', hint: 'O ícone de conversa por baixo da foto.', target: 'comment:f1', action: 'click', success: 'Caixa de comentário aberta.' },
      { instruction: 'Escreve: **Adoro-te**', hint: 'A caixa de texto do comentário.', target: 'field:comment', action: 'type', expectText: 'adoro', success: 'Comentário escrito.' },
      { instruction: 'Clica em **Publicar**.', hint: 'O botão azul "Publicar" ao lado da caixa.', target: 'btn:sendcomment', action: 'click', success: 'Comentário publicado!' },
      { instruction: 'Por fim, **Guarda** a foto (a bandeirinha).', hint: 'O ícone de marcador/bandeira à direita.', target: 'save:f1', action: 'click', success: 'Excelente! Fizeste tudo como um profissional.' },
    ],
  },
];
