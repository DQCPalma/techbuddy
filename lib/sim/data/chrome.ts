import type { SimHelpLink, SimScenario, SimStep } from '../types';

const SEARCH_HELP: SimHelpLink = {
  kind: 'article', label: 'Como pesquisar no Google', url: 'https://support.google.com/websearch/answer/134479?hl=pt',
};
const TABS_HELP: SimHelpLink = {
  kind: 'article', label: 'Gerir separadores no Chrome', url: 'https://support.google.com/chrome/answer/2391819?hl=pt',
};
const KEYBOARD_HELP: SimHelpLink = {
  kind: 'article', label: 'Atalhos de teclado do Chrome', url: 'https://support.google.com/chrome/answer/157179?hl=pt',
};
const BOOKMARK_HELP: SimHelpLink = {
  kind: 'article', label: 'Criar e encontrar marcadores no Chrome', url: 'https://support.google.com/chrome/answer/188842?hl=pt',
};

const bookmarkSteps: SimStep[] = [
  { instruction: 'Clica na **estrela** para adicionar um marcador.', hint: 'A estrela está no fim da barra de endereço.', target: 'browser:star', action: 'click', success: 'O marcador foi adicionado.' },
  { instruction: 'Clica em **Concluído**.', hint: 'É o botão no fundo da caixa do marcador.', target: 'dialog:bookmark-done', action: 'click', success: 'O site ficou nos teus marcadores.' },
];

// GOOGLE CHROME — 10 cenários reais, do mais básico ao mais difícil.
export const chrome: SimScenario[] = [
  {
    id: 'ch-1', app: 'chrome', difficulty: 1,
    title: 'Abrir um site',
    goal: 'Vais abrir um site escrevendo o endereço na barra de endereço.',
    help: [KEYBOARD_HELP],
    data: { startPage: 'newtab' },
    steps: [
      { instruction: 'Clica na barra de endereço e escreve: **google.pt**', hint: 'A barra branca comprida no topo, onde diz “Escreve um endereço”.', target: 'browser:address', action: 'type', expectText: 'google.pt', success: 'Endereço escrito.' },
      { instruction: 'Carrega em **Enter** para abrir o site.', hint: 'A tecla Enter fica à direita das letras no teclado.', target: 'browser:address', action: 'key', key: 'Enter', success: 'O site abriu neste separador.' },
    ],
  },
  {
    id: 'ch-2', app: 'chrome', difficulty: 1,
    title: 'Pesquisar no Google',
    goal: 'Procura informação sobre comboios usando o Google.',
    help: [SEARCH_HELP],
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Clica na caixa de pesquisa e escreve: **comboios cp**', hint: 'A caixa branca comprida no meio da página do Google.', target: 'search', action: 'type', expectText: 'comboio', success: 'Pesquisa escrita.' },
      { instruction: 'Carrega em **Enter** para pesquisar.', hint: 'Mantém o cursor na caixa de pesquisa e carrega em Enter.', target: 'search', action: 'key', key: 'Enter', success: 'Os resultados da pesquisa apareceram.' },
    ],
  },
  {
    id: 'ch-3', app: 'chrome', difficulty: 1,
    title: 'Abrir um resultado',
    goal: 'Dos resultados da pesquisa, abre o site dos comboios.',
    help: [SEARCH_HELP],
    data: { startPage: 'results' },
    steps: [
      { instruction: 'Clica no primeiro resultado: **CP — Comboios de Portugal**.', hint: 'O título azul em cima, “CP — Comboios de Portugal”.', target: 'result:r1', action: 'click', success: 'Entraste no site da CP!' },
    ],
  },
  {
    id: 'ch-4', app: 'chrome', difficulty: 2,
    title: 'Pesquisar e abrir o site dos comboios',
    goal: 'Faz a pesquisa completa e entra no site da CP.',
    help: [SEARCH_HELP],
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Escreve na caixa de pesquisa: **horário comboios**', hint: 'A caixa branca no meio do Google.', target: 'search', action: 'type', expectText: 'comboio', success: 'Escrito.' },
      { instruction: 'Carrega em **Enter** para pesquisar.', hint: 'Mantém o cursor na caixa de pesquisa e carrega em Enter.', target: 'search', action: 'key', key: 'Enter', success: 'Os resultados da pesquisa apareceram.' },
      { instruction: 'Abre o resultado **CP — Comboios de Portugal**.', hint: 'O primeiro título azul.', target: 'result:r1', action: 'click', success: 'Já estás no site dos comboios!' },
    ],
  },
  {
    id: 'ch-5', app: 'chrome', difficulty: 2,
    title: 'Ver a previsão do tempo',
    goal: 'Procura o tempo e abre o site da meteorologia.',
    help: [SEARCH_HELP],
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Escreve na pesquisa: **previsão do tempo**', hint: 'A caixa branca do Google.', target: 'search', action: 'type', expectText: 'tempo', success: 'Escrito.' },
      { instruction: 'Carrega em **Enter** para pesquisar.', hint: 'Mantém o cursor na caixa de pesquisa e carrega em Enter.', target: 'search', action: 'key', key: 'Enter', success: 'Os resultados da pesquisa apareceram.' },
      { instruction: 'Abre o resultado da **Meteorologia (IPMA)**.', hint: 'O segundo resultado, “Meteorologia”.', target: 'result:r2', action: 'click', success: 'Já podes ver o tempo!' },
    ],
  },
  {
    id: 'ch-6', app: 'chrome', difficulty: 2,
    title: 'Voltar à página anterior',
    goal: 'Abre um site e depois aprende a voltar atrás.',
    help: [KEYBOARD_HELP],
    data: { startPage: 'newtab' },
    steps: [
      { instruction: 'Escreve na barra de endereço: **cp.pt**', hint: 'A barra do endereço, no topo.', target: 'browser:address', action: 'type', expectText: 'cp.pt', success: 'Escrito.' },
      { instruction: 'Carrega em **Enter** para abrir o site.', hint: 'A tecla Enter fica à direita das letras no teclado.', target: 'browser:address', action: 'key', key: 'Enter', success: 'O site abriu neste separador.' },
      { instruction: 'Agora clica na **seta para trás** para voltar atrás.', hint: 'A primeira seta ← no canto superior esquerdo.', target: 'browser:back', action: 'click', success: 'Voltaste à página anterior!' },
    ],
  },
  {
    id: 'ch-7', app: 'chrome', difficulty: 2,
    title: 'Atualizar uma página e abrir um separador',
    goal: 'Aprende a recarregar uma página e a abrir um novo separador.',
    help: [KEYBOARD_HELP, TABS_HELP],
    data: { startPage: 'meteo' },
    steps: [
      { instruction: 'Clica no botão de **recarregar** (a seta redonda).', hint: 'A seta em círculo ↻, a seguir às setas de trás/frente.', target: 'browser:reload', action: 'click', success: 'Página atualizada.' },
      { instruction: 'Clica no **+** para abrir um separador novo.', hint: 'O sinal + está ao lado do separador atual.', target: 'browser:newtab', action: 'click', success: 'Abriu um separador em branco.' },
    ],
  },
  {
    id: 'ch-8', app: 'chrome', difficulty: 1,
    title: 'Guardar um site nos favoritos',
    goal: 'Guarda o site da CP para o encontrares depressa.',
    help: [BOOKMARK_HELP],
    data: { startPage: 'cp' },
    steps: [
      ...bookmarkSteps,
    ],
  },
  {
    id: 'ch-9', app: 'chrome', difficulty: 3,
    title: 'Procurar bilhetes de comboio',
    goal: 'Faz tudo: pesquisa, abre o site e guarda nos favoritos.',
    help: [SEARCH_HELP, BOOKMARK_HELP],
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Escreve na pesquisa: **bilhetes comboio lisboa porto**', hint: 'A caixa branca do Google.', target: 'search', action: 'type', expectText: 'comboio', success: 'Escrito.' },
      { instruction: 'Carrega em **Enter** para pesquisar.', hint: 'Mantém o cursor na caixa de pesquisa e carrega em Enter.', target: 'search', action: 'key', key: 'Enter', success: 'Os resultados da pesquisa apareceram.' },
      { instruction: 'Abre o site **CP — Comboios de Portugal**.', hint: 'O primeiro resultado azul.', target: 'result:r1', action: 'click', success: 'Estás no site dos comboios.' },
      ...bookmarkSteps,
    ],
  },
  {
    id: 'ch-10', app: 'chrome', difficulty: 3,
    title: 'Abrir um site num separador novo',
    goal: 'Abre um separador novo e vai ver a meteorologia.',
    help: [TABS_HELP, BOOKMARK_HELP],
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Clica no **+** para abrir um separador novo.', hint: 'O sinal + ao lado do separador, em cima.', target: 'browser:newtab', action: 'click', success: 'Separador novo aberto.' },
      { instruction: 'Escreve na barra: **ipma.pt**', hint: 'A barra do endereço, no topo.', target: 'browser:address', action: 'type', expectText: 'ipma.pt', success: 'Escrito.' },
      { instruction: 'Carrega em **Enter** para abrir o site.', hint: 'A tecla Enter fica à direita das letras no teclado.', target: 'browser:address', action: 'key', key: 'Enter', success: 'O site abriu neste separador.' },
      ...bookmarkSteps,
    ],
  },
];
