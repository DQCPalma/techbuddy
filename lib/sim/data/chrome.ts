import type { SimScenario } from '../types';

// GOOGLE CHROME — 10 cenários reais, do mais básico ao mais difícil.
export const chrome: SimScenario[] = [
  {
    id: 'ch-1', app: 'chrome', difficulty: 1,
    title: 'Abrir um site',
    goal: 'Vais abrir um site escrevendo o endereço na barra de cima.',
    data: { startPage: 'newtab' },
    steps: [
      { instruction: 'Clica na barra de cima e escreve: **google.pt**', hint: 'A barra branca comprida no topo, onde diz “Escreve um endereço”.', target: 'address', action: 'type', expectText: 'google', success: 'Endereço escrito.' },
      { instruction: 'Agora clica em **Ir** para abrir o site.', hint: 'O botão azul “Ir” no fim da barra.', target: 'btn:go', action: 'click', success: 'Abriste o Google!' },
    ],
  },
  {
    id: 'ch-2', app: 'chrome', difficulty: 1,
    title: 'Pesquisar no Google',
    goal: 'Procura informação sobre comboios usando o Google.',
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Clica na caixa de pesquisa e escreve: **comboios cp**', hint: 'A caixa branca comprida no meio da página do Google.', target: 'search', action: 'type', expectText: 'comboio', success: 'Pesquisa escrita.' },
      { instruction: 'Clica em **Pesquisa Google**.', hint: 'O botão cinzento por baixo da caixa.', target: 'btn:googlesearch', action: 'click', success: 'Apareceram os resultados!' },
    ],
  },
  {
    id: 'ch-3', app: 'chrome', difficulty: 1,
    title: 'Abrir um resultado',
    goal: 'Dos resultados da pesquisa, abre o site dos comboios.',
    data: { startPage: 'results' },
    steps: [
      { instruction: 'Clica no primeiro resultado: **CP — Comboios de Portugal**.', hint: 'O título azul em cima, “CP — Comboios de Portugal”.', target: 'result:r1', action: 'click', success: 'Entraste no site da CP!' },
    ],
  },
  {
    id: 'ch-4', app: 'chrome', difficulty: 2,
    title: 'Pesquisar e abrir o site dos comboios',
    goal: 'Faz a pesquisa completa e entra no site da CP.',
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Escreve na caixa de pesquisa: **horário comboios**', hint: 'A caixa branca no meio do Google.', target: 'search', action: 'type', expectText: 'comboio', success: 'Escrito.' },
      { instruction: 'Clica em **Pesquisa Google**.', hint: 'Botão cinzento por baixo.', target: 'btn:googlesearch', action: 'click', success: 'Resultados à vista.' },
      { instruction: 'Abre o resultado **CP — Comboios de Portugal**.', hint: 'O primeiro título azul.', target: 'result:r1', action: 'click', success: 'Já estás no site dos comboios!' },
    ],
  },
  {
    id: 'ch-5', app: 'chrome', difficulty: 2,
    title: 'Ver a previsão do tempo',
    goal: 'Procura o tempo e abre o site da meteorologia.',
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Escreve na pesquisa: **previsão do tempo**', hint: 'A caixa branca do Google.', target: 'search', action: 'type', expectText: 'tempo', success: 'Escrito.' },
      { instruction: 'Clica em **Pesquisa Google**.', hint: 'Botão cinzento.', target: 'btn:googlesearch', action: 'click', success: 'Resultados à vista.' },
      { instruction: 'Abre o resultado da **Meteorologia (IPMA)**.', hint: 'O segundo resultado, “Meteorologia”.', target: 'result:r2', action: 'click', success: 'Já podes ver o tempo!' },
    ],
  },
  {
    id: 'ch-6', app: 'chrome', difficulty: 2,
    title: 'Voltar à página anterior',
    goal: 'Abre um site e depois aprende a voltar atrás.',
    data: { startPage: 'newtab' },
    steps: [
      { instruction: 'Escreve na barra de cima: **cp.pt**', hint: 'A barra do endereço, no topo.', target: 'address', action: 'type', expectText: 'cp', success: 'Escrito.' },
      { instruction: 'Clica em **Ir**.', hint: 'Botão azul no fim da barra.', target: 'btn:go', action: 'click', success: 'Entraste no site.' },
      { instruction: 'Agora clica na **seta para trás** para voltar atrás.', hint: 'A primeira seta ← no canto superior esquerdo.', target: 'btn:back', action: 'click', success: 'Voltaste à página anterior!' },
    ],
  },
  {
    id: 'ch-7', app: 'chrome', difficulty: 2,
    title: 'Atualizar e ir ao início',
    goal: 'Aprende a recarregar uma página e a ir para a página inicial.',
    data: { startPage: 'meteo' },
    steps: [
      { instruction: 'Clica no botão de **recarregar** (a seta redonda).', hint: 'A seta em círculo ↻, a seguir às setas de trás/frente.', target: 'btn:reload', action: 'click', success: 'Página atualizada.' },
      { instruction: 'Agora clica no botão **Início** (a casinha).', hint: 'O ícone em forma de casa 🏠.', target: 'btn:home', action: 'click', success: 'Foste para a página inicial!' },
    ],
  },
  {
    id: 'ch-8', app: 'chrome', difficulty: 1,
    title: 'Guardar um site nos favoritos',
    goal: 'Guarda o site da CP para o encontrares depressa.',
    data: { startPage: 'cp' },
    steps: [
      { instruction: 'Clica na **estrela** para guardar este site nos favoritos.', hint: 'A estrela ☆ no fim da barra do endereço.', target: 'btn:bookmark', action: 'click', success: 'Site guardado nos favoritos!' },
    ],
  },
  {
    id: 'ch-9', app: 'chrome', difficulty: 3,
    title: 'Procurar bilhetes de comboio',
    goal: 'Faz tudo: pesquisa, abre o site e guarda nos favoritos.',
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Escreve na pesquisa: **bilhetes comboio lisboa porto**', hint: 'A caixa branca do Google.', target: 'search', action: 'type', expectText: 'comboio', success: 'Escrito.' },
      { instruction: 'Clica em **Pesquisa Google**.', hint: 'Botão cinzento por baixo.', target: 'btn:googlesearch', action: 'click', success: 'Resultados à vista.' },
      { instruction: 'Abre o site **CP — Comboios de Portugal**.', hint: 'O primeiro resultado azul.', target: 'result:r1', action: 'click', success: 'Estás no site dos comboios.' },
      { instruction: 'Guarda o site nos favoritos clicando na **estrela**.', hint: 'A estrela no fim da barra do endereço.', target: 'btn:bookmark', action: 'click', success: 'Tudo feito! Já tens os bilhetes à mão.' },
    ],
  },
  {
    id: 'ch-10', app: 'chrome', difficulty: 3,
    title: 'Abrir um site num separador novo',
    goal: 'Abre um separador novo e vai ver a meteorologia.',
    data: { startPage: 'google' },
    steps: [
      { instruction: 'Clica no **+** para abrir um separador novo.', hint: 'O sinal + ao lado do separador, em cima.', target: 'btn:newtab', action: 'click', success: 'Separador novo aberto.' },
      { instruction: 'Escreve na barra: **ipma.pt**', hint: 'A barra do endereço, no topo.', target: 'address', action: 'type', expectText: 'ipma', success: 'Escrito.' },
      { instruction: 'Clica em **Ir**.', hint: 'Botão azul no fim da barra.', target: 'btn:go', action: 'click', success: 'Abriste a meteorologia.' },
      { instruction: 'Guarda nos favoritos com a **estrela**.', hint: 'A estrela no fim da barra.', target: 'btn:bookmark', action: 'click', success: 'Boa! Já sabes abrir separadores e guardar sites.' },
    ],
  },
];
