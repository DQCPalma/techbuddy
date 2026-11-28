import type { SimHelpLink, SimScenario, SimStep } from '../types';

const PLAYER_HELP: SimHelpLink = {
  kind: 'article', label: 'Reproduzir, pausar e guardar faixas no Spotify', url: 'https://support.spotify.com/pt-pt/article/now-playing/',
};
const SEARCH_HELP: SimHelpLink = {
  kind: 'article', label: 'Começar a usar o Spotify', url: 'https://support.spotify.com/pt-pt/article/getting-started/',
};
const PLAYLIST_HELP: SimHelpLink = {
  kind: 'article', label: 'Criar e editar playlists', url: 'https://support.spotify.com/pt-pt/article/create-playlists/',
};

const searchMusic: SimStep = {
  instruction: 'Clica na barra **O que queres ouvir?**, no topo.',
  hint: 'A caixa com a lupa está ao lado do botão «Início».',
  target: 'nav:search', action: 'click', success: 'Já podes escrever o que procuras.',
};

function createPlaylist(name: string): SimStep[] {
  return [
    { instruction: 'Clica em **Criar** (o sinal +) junto de **A tua Biblioteca**.', hint: 'O sinal + está à direita do título da biblioteca.', target: 'btn:newplaylist', action: 'click', success: 'O menu de criação abriu.' },
    { instruction: 'Escolhe **Playlist**.', hint: 'É a opção com o ícone da lista de músicas.', target: 'menu:create-playlist', action: 'click', success: 'O Spotify criou uma playlist vazia.' },
    { instruction: 'Clica no **nome da playlist** para o mudares.', hint: 'Clica no título grande da playlist que acabaste de abrir.', target: 'btn:edit-playlist', action: 'click', success: 'Abriu a caixa «Editar detalhes».' },
    { instruction: `No campo **Nome**, escreve **${name}**.`, hint: 'A caixa contém o nome atual. Substitui-o pelo novo.', target: 'field:playlistname', action: 'type', expectText: name, success: 'Nome escrito.' },
    { instruction: 'Clica em **Guardar**.', hint: 'O botão está no fundo da caixa.', target: 'btn:createplaylist', action: 'click', success: 'A playlist ficou com o nome escolhido.' },
  ];
}

// SPOTIFY — 10 cenários reais, do mais básico ao mais difícil.
export const spotify: SimScenario[] = [
  {
    id: 'sp-1', app: 'spotify', difficulty: 1,
    title: 'Ouvir uma música',
    goal: 'Põe uma música da Amália a tocar e depois faz uma pausa.',
    help: [PLAYER_HELP],
    steps: [
      { instruction: 'Clica no botão de **tocar** da música *Fá-la nana*.', hint: 'O botão redondo com o triângulo (play), ao lado da música.', target: 'play:t1', action: 'click', success: 'A música começou a tocar!' },
      { instruction: 'Agora faz **Pausa** no leitor em baixo.', hint: 'O botão redondo branco no centro da barra de baixo.', target: 'btn:pause', action: 'click', success: 'Fizeste uma pausa. Já sabes pôr e parar música.' },
    ],
  },
  {
    id: 'sp-2', app: 'spotify', difficulty: 1,
    title: 'Procurar música',
    goal: 'Procura músicas da Amália Rodrigues.',
    help: [SEARCH_HELP],
    steps: [
      searchMusic,
      { instruction: 'Escreve na barra: **Amália**', hint: 'A barra onde diz "O que queres ouvir?".', target: 'search', action: 'type', expectText: 'amalia', success: 'A procurar pela Amália...' },
    ],
  },
  {
    id: 'sp-3', app: 'spotify', difficulty: 2,
    title: 'Procurar e tocar',
    goal: 'Procura a Amália e põe uma música dela a tocar.',
    help: [SEARCH_HELP],
    steps: [
      searchMusic,
      { instruction: 'Escreve: **Amália**', hint: 'A barra "O que queres ouvir?".', target: 'search', action: 'type', expectText: 'amalia', success: 'Apareceram resultados.' },
      { instruction: 'Clica em **tocar** na música *Fá-la nana*.', hint: 'O botão de play ao lado da música.', target: 'play:t1', action: 'click', success: 'A tocar!' },
    ],
  },
  {
    id: 'sp-4', app: 'spotify', difficulty: 2,
    title: 'Guardar uma música',
    goal: 'Põe uma música a tocar e marca-a como favorita com o coração.',
    help: [PLAYER_HELP],
    steps: [
      { instruction: 'Clica em **tocar** na música *Uma Casa Portuguesa*.', hint: 'O botão de play ao lado dessa música.', target: 'play:t2', action: 'click', success: 'A tocar!' },
      { instruction: 'Clica no **Guardar** (um + dentro de um círculo) junto dessa música.', hint: 'O sinal + dentro de um círculo ao lado do título da música.', target: 'like:t2', action: 'click', success: 'Marcaste como favorita! Fica guardada para ti.' },
    ],
  },
  {
    id: 'sp-5', app: 'spotify', difficulty: 2,
    title: 'Criar uma playlist',
    goal: 'Cria uma lista de músicas chamada "Fados".',
    help: [PLAYLIST_HELP],
    steps: createPlaylist('Fados'),
  },
  {
    id: 'sp-6', app: 'spotify', difficulty: 1,
    title: 'Pausar e retomar',
    goal: 'Aprende a parar e a voltar a pôr a música a tocar.',
    help: [PLAYER_HELP],
    steps: [
      { instruction: 'Clica em **tocar** na música *Fá-la nana*.', hint: 'O botão de play ao lado da música.', target: 'play:t1', action: 'click', success: 'A tocar!' },
      { instruction: 'Faz **Pausa** no leitor em baixo.', hint: 'O botão branco no centro da barra de baixo.', target: 'btn:pause', action: 'click', success: 'Em pausa.' },
      { instruction: 'Volta a pôr a tocar com o botão **Tocar**.', hint: 'O mesmo botão branco no centro, agora com o triângulo.', target: 'btn:play', action: 'click', success: 'A tocar de novo! Já controlas a música.' },
    ],
  },
  {
    id: 'sp-7', app: 'spotify', difficulty: 2,
    title: 'Passar à música seguinte',
    goal: 'Põe música a tocar e salta para a próxima.',
    help: [PLAYER_HELP],
    steps: [
      { instruction: 'Clica em **tocar** na música *Fá-la nana*.', hint: 'O botão de play ao lado da música.', target: 'play:t1', action: 'click', success: 'A tocar!' },
      { instruction: 'Clica em **Seguinte** para passar à próxima música.', hint: 'O botão com a seta para a direita, na barra de baixo.', target: 'btn:next', action: 'click', success: 'Passaste à música seguinte!' },
    ],
  },
  {
    id: 'sp-8', app: 'spotify', difficulty: 2,
    title: 'Voltar à música anterior',
    goal: 'Põe música a tocar e volta atrás.',
    help: [PLAYER_HELP],
    steps: [
      { instruction: 'Clica em **tocar** na música *Uma Casa Portuguesa*.', hint: 'O botão de play ao lado da música.', target: 'play:t2', action: 'click', success: 'A tocar!' },
      { instruction: 'Clica em **Anterior** para voltar à música de trás.', hint: 'O botão com a seta para a esquerda, na barra de baixo.', target: 'btn:prev', action: 'click', success: 'Voltaste atrás!' },
    ],
  },
  {
    id: 'sp-9', app: 'spotify', difficulty: 3,
    title: 'Procurar, tocar e gostar',
    goal: 'Procura a Dulce Pontes, ouve uma música e marca-a como favorita.',
    help: [SEARCH_HELP],
    steps: [
      searchMusic,
      { instruction: 'Escreve: **Dulce**', hint: 'A barra "O que queres ouvir?".', target: 'search', action: 'type', expectText: 'dulce', success: 'Apareceram resultados.' },
      { instruction: 'Clica em **tocar** na música *Canto do Mar*.', hint: 'O botão de play ao lado da música da Dulce Pontes.', target: 'play:t3', action: 'click', success: 'A tocar!' },
      { instruction: 'Clica no **Guardar** (o + dentro de um círculo) junto da música.', hint: 'O sinal + dentro de um círculo ao lado do título da música.', target: 'like:t3', action: 'click', success: 'Excelente! Procuraste, ouviste e guardaste.' },
    ],
  },
  {
    id: 'sp-10', app: 'spotify', difficulty: 3,
    title: 'Montar a tua coletânea',
    goal: 'Cria uma playlist, procura uma música e adiciona-a à lista.',
    help: [PLAYLIST_HELP],
    steps: [
      ...createPlaylist('As minhas favoritas'),
      searchMusic,
      { instruction: 'Escreve **Lisboa Antiga** na pesquisa.', hint: 'Usa a caixa no topo do leitor.', target: 'search', action: 'type', expectText: 'lisboa antiga', success: 'Encontraste a música.' },
      { instruction: 'Clica em **Mais opções** junto de «Lisboa Antiga».', hint: 'São os três pontos à direita da música.', target: 'track-menu:t4', action: 'click', success: 'Abriu o menu da música.' },
      { instruction: 'Escolhe **Adicionar à playlist**.', hint: 'Procura esta opção no menu.', target: 'menu:add-to-playlist', action: 'click', success: 'Apareceu a tua playlist.' },
      { instruction: 'Escolhe **As minhas favoritas**.', hint: 'É o nome que deste à playlist.', target: 'menu:choose-playlist', action: 'click', success: 'A música passou a fazer parte da tua playlist.' },
    ],
  },
];
