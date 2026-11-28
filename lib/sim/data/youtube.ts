import type { SimHelpLink, SimScenario } from '../types';

const HELP_YT: SimHelpLink = { kind: 'article', label: 'Centro de Ajuda do YouTube', url: 'https://support.google.com/youtube/?hl=pt' };
const HELP_CAPTIONS: SimHelpLink = { kind: 'article', label: 'Gerir legendas no YouTube', url: 'https://support.google.com/youtube/answer/100078?hl=pt' };
const HELP_SUB: SimHelpLink = { kind: 'article', label: 'Subscrever canais do YouTube', url: 'https://support.google.com/youtube/answer/4489286?hl=pt' };

export const youtube: SimScenario[] = [
  {
    id: 'yt-1', app: 'youtube', difficulty: 1,
    title: 'Procurar e abrir um vídeo de receita',
    goal: 'Pesquisa por "bolo de laranja" e abre o vídeo da receita.',
    help: [HELP_YT],
    steps: [
      { instruction: 'Clica na barra **Pesquisar** no topo e escreve: **bolo de laranja**', hint: 'A caixa comprida no topo do YouTube.', target: 'search', action: 'type', expectText: 'bolo', success: 'Pesquisa escrita.' },
      { instruction: 'Carrega em **Enter** para ver os resultados.', hint: 'Tecla Enter.', target: 'search', action: 'key', key: 'Enter', success: 'Resultados à vista.' },
      { instruction: 'Clica no vídeo **Bolo de Laranja Fofinho**.', hint: 'O cartão com o título da receita.', target: 'video:v1', action: 'click', success: 'O vídeo começou a tocar!' },
    ],
  },
  {
    id: 'yt-2', app: 'youtube', difficulty: 1,
    title: 'Pausar e retomar um vídeo',
    goal: 'Aprende a parar o vídeo para apontar uma receita e depois continuar.',
    help: [HELP_YT],
    data: { startVideo: 'v1' },
    steps: [
      { instruction: 'Clica em **Pausa** no canto inferior esquerdo do vídeo.', hint: 'As duas barrinhas verticais.', target: 'btn:pause', action: 'click', success: 'Vídeo em pausa.' },
      { instruction: 'Volta a clicar em **Reproduzir** para continuar.', hint: 'O triângulo no mesmo sítio.', target: 'btn:play', action: 'click', success: 'A reproduzir novamente!' },
    ],
  },
  {
    id: 'yt-3', app: 'youtube', difficulty: 1,
    title: 'Ativar legendas num vídeo',
    goal: 'Ativa as legendas (CC) para leres o que estão a dizer no vídeo.',
    help: [HELP_CAPTIONS],
    data: { startVideo: 'v1' },
    steps: [
      { instruction: 'Clica no botão de **Legendas (CC)** no canto inferior direito do vídeo.', hint: 'Ícone de legendas ao lado do ecrã inteiro.', target: 'btn:captions', action: 'click', success: 'As legendas apareceram no vídeo!' },
    ],
  },
  {
    id: 'yt-4', app: 'youtube', difficulty: 1,
    title: 'Silenciar o som do vídeo',
    goal: 'Desativa o som rapidamente se o telefone tocar.',
    help: [HELP_YT],
    data: { startVideo: 'v2' },
    steps: [
      { instruction: 'Clica no ícone da **coluna de som** no canto inferior esquerdo do vídeo.', hint: 'Logo ao lado do botão de Pausa.', target: 'btn:mute', action: 'click', success: 'Som silenciado!' },
    ],
  },
  {
    id: 'yt-5', app: 'youtube', difficulty: 1,
    title: 'Ver um vídeo em ecrã inteiro',
    goal: 'Aumenta o vídeo para o veres melhor e depois volta ao tamanho normal.',
    help: [HELP_YT],
    data: { startVideo: 'v3' },
    steps: [
      { instruction: 'Clica em **Ecrã inteiro** no canto inferior direito do leitor.', hint: 'Ícone dos quatro cantos.', target: 'btn:fullscreen', action: 'click', success: 'Vídeo em ecrã maior!' },
      { instruction: 'Clica novamente no mesmo botão para **sair do ecrã inteiro**.', hint: 'Canto inferior direito do vídeo.', target: 'btn:fullscreen', action: 'click', success: 'Voltou ao tamanho normal!' },
    ],
  },
  {
    id: 'yt-6', app: 'youtube', difficulty: 2,
    title: 'Subscrever um canal e dar Gosto',
    goal: 'Subscreve o canal Cozinha da Avó e mostra que gostaste do vídeo.',
    help: [HELP_SUB],
    data: { startVideo: 'v1' },
    steps: [
      { instruction: 'Clica em **Subscrever** por baixo do vídeo.', hint: 'Botão preto ao lado do nome do canal.', target: 'btn:subscribe', action: 'click', success: 'Subscreveste o canal gratuitamente!' },
      { instruction: 'Clica em **Gosto** (polegar para cima).', hint: 'À direita do botão Subscrever.', target: 'btn:like', action: 'click', success: 'Gostaste do vídeo!' },
    ],
  },
  {
    id: 'yt-7', app: 'youtube', difficulty: 2,
    title: 'Guardar vídeo em "Ver mais tarde"',
    goal: 'Guarda o vídeo de alongamentos para o veres mais tarde e confirma na tua lista.',
    help: [HELP_YT],
    data: { startVideo: 'v3' },
    steps: [
      { instruction: 'Clica em **Guardar** por baixo do vídeo.', hint: 'Botão com ícone de marcador.', target: 'btn:save', action: 'click', success: 'Guardado em Ver mais tarde.' },
      { instruction: 'Clica em **Ver mais tarde** no menu da esquerda.', hint: 'Ícone do relógio na coluna esquerda.', target: 'nav:watchlater', action: 'click', success: 'Lá está o vídeo guardado!' },
    ],
  },
  {
    id: 'yt-8', app: 'youtube', difficulty: 2,
    title: 'Partilhar um vídeo copiando a ligação',
    goal: 'Copia o endereço do vídeo de fado para enviares a um amigo.',
    help: [HELP_YT],
    data: { startVideo: 'v2' },
    steps: [
      { instruction: 'Clica em **Partilhar** por baixo do vídeo.', hint: 'Botão com seta de partilha.', target: 'btn:share', action: 'click', success: 'Janela de partilha aberta.' },
      { instruction: 'Clica em **Copiar** para copiar a ligação.', hint: 'Botão azul "Copiar".', target: 'btn:copylink', action: 'click', success: 'Ligação copiada! Agora já podes colar num email ou mensagem.' },
    ],
  },
  {
    id: 'yt-9', app: 'youtube', difficulty: 2,
    title: 'Deixar um comentário simpático',
    goal: 'Escreve um comentário a agradecer a receita do bolo.',
    help: [HELP_YT],
    data: { startVideo: 'v1' },
    steps: [
      { instruction: 'Na caixa **Adiciona um comentário...**, escreve: **Adorei a receita!**', hint: 'Por baixo dos botões do vídeo.', target: 'field:comment', action: 'type', expectText: 'receita', success: 'Comentário escrito.' },
      { instruction: 'Clica em **Comentar**.', hint: 'Botão azul à direita da caixa.', target: 'btn:comment', action: 'click', success: 'Comentário publicado!' },
    ],
  },
  {
    id: 'yt-10', app: 'youtube', difficulty: 3,
    title: 'Procurar fado, ativar legendas e subscrever',
    goal: 'Pesquisa por fado, abre o concerto, ativa legendas e subscreve o canal.',
    help: [HELP_YT, HELP_CAPTIONS, HELP_SUB],
    steps: [
      { instruction: 'Na pesquisa, escreve: **fado**', hint: 'Barra no topo.', target: 'search', action: 'type', expectText: 'fado', success: 'Escrito.' },
      { instruction: 'Carrega em **Enter**.', hint: 'Tecla Enter.', target: 'search', action: 'key', key: 'Enter', success: 'Resultados abertos.' },
      { instruction: 'Abre **Fado de Lisboa ao Vivo**.', hint: 'Cartão do concerto.', target: 'video:v2', action: 'click', success: 'A tocar!' },
      { instruction: 'Ativa as **Legendas (CC)**.', hint: 'Canto inferior direito do vídeo.', target: 'btn:captions', action: 'click', success: 'Legendas ligadas.' },
      { instruction: 'Clica em **Subscrever**.', hint: 'Botão preto por baixo do vídeo.', target: 'btn:subscribe', action: 'click', success: 'Excelente! Já dominas o YouTube.' },
    ],
  },
  {
    id: 'yt-11', app: 'youtube', difficulty: 3,
    title: 'Sessão de exercício: pesquisar, ecrã inteiro e guardar',
    goal: 'Encontra a aula de alongamentos, põe em ecrã inteiro, volta atrás e guarda em Ver mais tarde.',
    help: [HELP_YT],
    steps: [
      { instruction: 'Pesquisa por **alongamento** na barra do topo.', hint: 'Barra Pesquisar.', target: 'search', action: 'type', expectText: 'alongamento', success: 'Escrito.' },
      { instruction: 'Carrega em **Enter**.', hint: 'Tecla Enter.', target: 'search', action: 'key', key: 'Enter', success: 'Resultados abertos.' },
      { instruction: 'Abre **Exercícios Suaves de Alongamento em Casa**.', hint: 'Cartão verde.', target: 'video:v3', action: 'click', success: 'Vídeo aberto.' },
      { instruction: 'Clica em **Ecrã inteiro**.', hint: 'Canto inferior direito do leitor.', target: 'btn:fullscreen', action: 'click', success: 'Ecrã inteiro ativo.' },
      { instruction: 'Clica em **Guardar** para ver noutra altura.', hint: 'Botão Guardar por baixo do vídeo.', target: 'btn:save', action: 'click', success: 'Guardado!' },
      { instruction: 'Abre **Ver mais tarde** no menu esquerdo para confirmar.', hint: 'Ícone do relógio.', target: 'nav:watchlater', action: 'click', success: 'Aula guardada e confirmada!' },
    ],
  },
  {
    id: 'yt-12', app: 'youtube', difficulty: 3,
    title: 'Apoiar um criador por completo',
    goal: 'No vídeo da receita, ativa legendas, dá Gosto, subscreve, comenta e copia a ligação para partilhar.',
    help: [HELP_SUB, HELP_CAPTIONS],
    data: { startVideo: 'v1' },
    steps: [
      { instruction: 'Ativa as **Legendas (CC)**.', hint: 'No leitor do vídeo.', target: 'btn:captions', action: 'click', success: 'Legendas ligadas.' },
      { instruction: 'Clica em **Subscrever**.', hint: 'Botão preto.', target: 'btn:subscribe', action: 'click', success: 'Subscrito.' },
      { instruction: 'Clica em **Gosto**.', hint: 'Polegar para cima.', target: 'btn:like', action: 'click', success: 'Gosto registado.' },
      { instruction: 'Escreve o comentário: **Muito bem explicado!**', hint: 'Caixa de comentário.', target: 'field:comment', action: 'type', expectText: 'explicado', success: 'Comentário escrito.' },
      { instruction: 'Clica em **Comentar**.', hint: 'Botão azul.', target: 'btn:comment', action: 'click', success: 'Publicado.' },
      { instruction: 'Clica em **Partilhar**.', hint: 'Botão Partilhar.', target: 'btn:share', action: 'click', success: 'Menu aberto.' },
      { instruction: 'Clica em **Copiar**.', hint: 'Botão azul Copiar.', target: 'btn:copylink', action: 'click', success: 'Apoiaste o canal e copiaste o link!' },
    ],
  },
  {
    id: 'yt-13', app: 'youtube', difficulty: 3,
    title: 'Alternar entre dois vídeos e gerir som',
    goal: 'Abre o vídeo de fado, silencia o som, regressa ao Início e abre o vídeo do bolo de laranja.',
    help: [HELP_YT],
    steps: [
      { instruction: 'Abre **Fado de Lisboa ao Vivo**.', hint: 'Segundo cartão.', target: 'video:v2', action: 'click', success: 'A tocar.' },
      { instruction: 'Silencia o som na **coluna**.', hint: 'Canto inferior esquerdo do vídeo.', target: 'btn:mute', action: 'click', success: 'Silenciado.' },
      { instruction: 'Clica em **Início** (ou no logótipo do YouTube) para voltar à lista.', hint: 'Canto superior esquerdo.', target: 'nav:home', action: 'click', success: 'De volta ao Início.' },
      { instruction: 'Abre **Bolo de Laranja Fofinho**.', hint: 'Primeiro cartão.', target: 'video:v1', action: 'click', success: 'Alternaste entre vídeos com facilidade!' },
    ],
  },
  {
    id: 'yt-14', app: 'youtube', difficulty: 3,
    title: 'Pausar receita, anotar e partilhar com a família',
    goal: 'Pausa o vídeo da receita, ativa legendas para ler os ingredientes, guarda e copia a ligação.',
    help: [HELP_CAPTIONS, HELP_YT],
    data: { startVideo: 'v1' },
    steps: [
      { instruction: 'Ativa as **Legendas (CC)**.', hint: 'Canto inferior direito do vídeo.', target: 'btn:captions', action: 'click', success: 'Legendas visíveis.' },
      { instruction: 'Faz **Pausa** para leres com calma.', hint: 'Canto inferior esquerdo do vídeo.', target: 'btn:pause', action: 'click', success: 'Em pausa.' },
      { instruction: 'Clica em **Guardar**.', hint: 'Botão Guardar por baixo do vídeo.', target: 'btn:save', action: 'click', success: 'Guardado em Ver mais tarde.' },
      { instruction: 'Clica em **Partilhar**.', hint: 'Botão Partilhar.', target: 'btn:share', action: 'click', success: 'Menu aberto.' },
      { instruction: 'Clica em **Copiar**.', hint: 'Copia a ligação.', target: 'btn:copylink', action: 'click', success: 'Pronto para enviar a receita à família!' },
    ],
  },
  {
    id: 'yt-15', app: 'youtube', difficulty: 3,
    title: 'Maratona completa no YouTube',
    goal: 'Pesquisa por saúde, vê em ecrã inteiro, pausa, subscreve, guarda e confirma em Ver mais tarde.',
    help: [HELP_YT, HELP_SUB],
    steps: [
      { instruction: 'Pesquisa por **saúde** no topo.', hint: 'Barra Pesquisar.', target: 'search', action: 'type', expectText: 'saude', success: 'Escrito.' },
      { instruction: 'Carrega em **Enter**.', hint: 'Tecla Enter.', target: 'search', action: 'key', key: 'Enter', success: 'Resultados abertos.' },
      { instruction: 'Abre **Exercícios Suaves de Alongamento em Casa**.', hint: 'Cartão do canal Saúde Ativa.', target: 'video:v3', action: 'click', success: 'Vídeo aberto.' },
      { instruction: 'Põe em **Ecrã inteiro**.', hint: 'Canto inferior direito.', target: 'btn:fullscreen', action: 'click', success: 'Ecrã inteiro.' },
      { instruction: 'Faz **Pausa**.', hint: 'Canto inferior esquerdo.', target: 'btn:pause', action: 'click', success: 'Em pausa.' },
      { instruction: 'Clica em **Subscrever**.', hint: 'Botão preto.', target: 'btn:subscribe', action: 'click', success: 'Subscrito.' },
      { instruction: 'Clica em **Guardar**.', hint: 'Botão Guardar.', target: 'btn:save', action: 'click', success: 'Guardado.' },
      { instruction: 'Abre **Ver mais tarde** no menu esquerdo.', hint: 'Ícone do relógio.', target: 'nav:watchlater', action: 'click', success: 'Dominas o YouTube a 100%!' },
    ],
  },
];
