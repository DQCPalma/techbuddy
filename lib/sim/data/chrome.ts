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
  {
    id: 'ch-11', app: 'chrome', difficulty: 3,
    title: 'Comparar dois sites em separadores diferentes',
    goal: 'Abre a CP num separador, abre um segundo separador para o tempo (IPMA) e guarda nos marcadores.',
    help: [TABS_HELP, BOOKMARK_HELP],
    data: { startPage: 'newtab' },
    steps: [
      { instruction: 'Na barra de endereço, escreve **cp.pt**.', hint: 'Barra branca no topo.', target: 'browser:address', action: 'type', expectText: 'cp.pt', success: 'Endereço escrito.' },
      { instruction: 'Carrega em **Enter**.', hint: 'Abre o site da CP.', target: 'browser:address', action: 'key', key: 'Enter', success: 'Site da CP aberto.' },
      { instruction: 'Clica no **+** para abrir um segundo separador.', hint: 'Ao lado do primeiro separador.', target: 'browser:newtab', action: 'click', success: 'Novo separador aberto.' },
      { instruction: 'Escreve **ipma.pt** na barra de endereço.', hint: 'Barra branca no topo.', target: 'browser:address', action: 'type', expectText: 'ipma.pt', success: 'Endereço escrito.' },
      { instruction: 'Carrega em **Enter**.', hint: 'Abre a meteorologia.', target: 'browser:address', action: 'key', key: 'Enter', success: 'Meteorologia aberta.' },
      ...bookmarkSteps,
    ],
  },
  {
    id: 'ch-12', app: 'chrome', difficulty: 3,
    title: 'Pesquisar, recuar e abrir outro resultado',
    goal: 'Pesquisa no Google, entra na CP, volta atrás aos resultados e abre a meteorologia.',
    help: [SEARCH_HELP, KEYBOARD_HELP],
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Escreve **viagem fim de semana** na pesquisa do Google.', hint: 'Caixa branca no centro.', target: 'search', action: 'type', expectText: 'viagem', success: 'Pesquisa escrita.' },
      { instruction: 'Carrega em **Enter**.', hint: 'Mostra os resultados.', target: 'search', action: 'key', key: 'Enter', success: 'Resultados à vista.' },
      { instruction: 'Abre **CP — Comboios de Portugal**.', hint: 'Primeiro resultado azul.', target: 'result:r1', action: 'click', success: 'Entraste na CP.' },
      { instruction: 'Clica na seta **Retroceder** (←) para voltar aos resultados.', hint: 'Canto superior esquerdo.', target: 'browser:back', action: 'click', success: 'Voltaste aos resultados.' },
      { instruction: 'Agora abre **Meteorologia — Previsão do tempo**.', hint: 'Segundo resultado azul.', target: 'result:r2', action: 'click', success: 'Já sabes alternar entre resultados!' },
    ],
  },
  {
    id: 'ch-13', app: 'chrome', difficulty: 3,
    title: 'Navegar para trás, para a frente e atualizar',
    goal: 'Abre o Continente, recua ao novo separador, avança de novo e atualiza a página.',
    help: [KEYBOARD_HELP],
    data: { startPage: 'newtab' },
    steps: [
      { instruction: 'Escreve **continente.pt** na barra de endereço.', hint: 'Barra no topo.', target: 'browser:address', action: 'type', expectText: 'continente.pt', success: 'Escrito.' },
      { instruction: 'Carrega em **Enter**.', hint: 'Abre o site.', target: 'browser:address', action: 'key', key: 'Enter', success: 'Site aberto.' },
      { instruction: 'Clica em **Retroceder** (←).', hint: 'Primeira seta no topo esquerdo.', target: 'browser:back', action: 'click', success: 'Voltaste atrás.' },
      { instruction: 'Clica em **Avançar** (→) para regressar ao site.', hint: 'Segunda seta no topo esquerdo.', target: 'browser:forward', action: 'click', success: 'Regressaste ao Continente.' },
      { instruction: 'Clica em **Atualizar** (↻).', hint: 'Seta redonda ao lado de Avançar.', target: 'browser:reload', action: 'click', success: 'Página atualizada!' },
    ],
  },
  {
    id: 'ch-14', app: 'chrome', difficulty: 3,
    title: 'Abrir separador extra e fechá-lo sem perder o anterior',
    goal: 'Abre um separador novo, visita a CP e depois fecha esse separador para voltar ao Google.',
    help: [TABS_HELP],
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Clica no **+** para abrir um separador novo.', hint: 'No topo, ao lado do separador Google.', target: 'browser:newtab', action: 'click', success: 'Segundo separador aberto.' },
      { instruction: 'Escreve **cp.pt** na barra de endereço.', hint: 'Barra no topo.', target: 'browser:address', action: 'type', expectText: 'cp.pt', success: 'Escrito.' },
      { instruction: 'Carrega em **Enter**.', hint: 'Abre a CP.', target: 'browser:address', action: 'key', key: 'Enter', success: 'Site da CP aberto.' },
      { instruction: 'Fecha este segundo separador clicando no **×** do separador da CP.', hint: 'A cruz pequena dentro do separador da direita.', target: 'browser:tab-close:1', action: 'click', success: 'Separador fechado e voltaste ao Google!' },
    ],
  },
  {
    id: 'ch-15', app: 'chrome', difficulty: 3,
    title: 'Pesquisa completa, favorito e novo separador',
    goal: 'Pesquisa a meteorologia, abre o IPMA, guarda nos marcadores, atualiza e abre um novo separador.',
    help: [SEARCH_HELP, BOOKMARK_HELP, TABS_HELP],
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Escreve **tempo amanhã** na pesquisa do Google.', hint: 'Caixa branca no centro.', target: 'search', action: 'type', expectText: 'tempo', success: 'Pesquisa escrita.' },
      { instruction: 'Carrega em **Enter**.', hint: 'Mostra os resultados.', target: 'search', action: 'key', key: 'Enter', success: 'Resultados abertos.' },
      { instruction: 'Abre **Meteorologia — Previsão do tempo**.', hint: 'Segundo resultado azul.', target: 'result:r2', action: 'click', success: 'Site do IPMA aberto.' },
      ...bookmarkSteps,
      { instruction: 'Atualiza a página clicando em **↻**.', hint: 'Seta redonda no topo esquerdo.', target: 'browser:reload', action: 'click', success: 'Página atualizada.' },
      { instruction: 'Abre um **Novo separador** (+).', hint: 'Sinal + ao lado do separador.', target: 'browser:newtab', action: 'click', success: 'Fluxo avançado de navegação concluído!' },
    ],
  },
];
