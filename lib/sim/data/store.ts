import type { SimHelpLink, SimScenario, SimStep } from '../types';

const STORE_HELP: SimHelpLink = {
  kind: 'article', label: 'Obter aplicações e jogos na Microsoft Store', url: 'https://support.microsoft.com/pt-pt/accounts-billing/get-trusted-apps-and-games-from-microsoft-store',
};
const confirmSearch: SimStep = {
  instruction: 'Carrega em **Enter** para ver os resultados.',
  hint: 'Usa a tecla Enter à direita das letras do teclado.',
  target: 'search', action: 'key', key: 'Enter', success: 'A lista de resultados abriu.',
};
const getApp: SimStep = {
  instruction: 'Na página da aplicação, clica em **Obter**.',
  hint: 'É o botão abaixo do nome da aplicação.',
  target: 'btn:install', action: 'click', success: 'A instalação de treino começou.',
};

// MICROSOFT STORE — 10 cenários reais, do mais básico ao mais difícil.
export const store: SimScenario[] = [
  {
    id: 'st-1', app: 'store', difficulty: 1,
    title: 'Procurar uma aplicação',
    goal: 'Queres o WhatsApp. Procura-o na loja de aplicações.',
    help: [STORE_HELP],
    steps: [
      { instruction: 'Clica na barra de pesquisa e escreve: **WhatsApp**', hint: 'A barra em cima onde diz "Procurar aplicações".', target: 'search', action: 'type', expectText: 'whatsapp', success: 'Encontraste o WhatsApp na lista.' },
      confirmSearch,
      { instruction: 'Clica no **WhatsApp** para ver os detalhes.', hint: 'Clica no nome ou no ícone verde do WhatsApp.', target: 'app:whatsapp', action: 'click', success: 'Boa! Estás a ver a página da aplicação.' },
    ],
  },
  {
    id: 'st-2', app: 'store', difficulty: 1,
    title: 'Ver e instalar o Zoom',
    goal: 'Vais instalar o Zoom para fazeres videochamadas com a família.',
    help: [STORE_HELP],
    steps: [
      { instruction: 'Clica no **Zoom** para abrir a página dele.', hint: 'Clica no nome ou no ícone azul do Zoom na lista.', target: 'app:zoom', action: 'click', success: 'Estás na página do Zoom.' },
      getApp,
    ],
  },
  {
    id: 'st-3', app: 'store', difficulty: 2,
    title: 'Procurar e instalar rapidamente',
    goal: 'Instala o WhatsApp diretamente a partir da lista de resultados.',
    help: [STORE_HELP],
    steps: [
      { instruction: 'Procura por: **WhatsApp**', hint: 'Escreve na barra de pesquisa em cima.', target: 'search', action: 'type', expectText: 'whatsapp', success: 'Encontraste o WhatsApp.' },
      confirmSearch,
      { instruction: 'Clica em **WhatsApp** para abrir a página da aplicação.', hint: 'Escolhe o cartão com o nome da aplicação nos resultados.', target: 'app:whatsapp', action: 'click', success: 'A página da aplicação abriu.' },
      getApp,
    ],
  },
  {
    id: 'st-4', app: 'store', difficulty: 2,
    title: 'Instalar o Spotify',
    goal: 'Vais instalar o Spotify para ouvires música.',
    help: [STORE_HELP],
    steps: [
      { instruction: 'Clica no **Spotify** para abrir a página.', hint: 'O ícone verde do Spotify na lista.', target: 'app:spotify', action: 'click', success: 'Estás na página do Spotify.' },
      getApp,
    ],
  },
  {
    id: 'st-5', app: 'store', difficulty: 2,
    title: 'Procurar e obter o Zoom',
    goal: 'Procura o Zoom e instala-o a partir da lista.',
    help: [STORE_HELP],
    steps: [
      { instruction: 'Procura por: **Zoom**', hint: 'Escreve na barra de pesquisa em cima.', target: 'search', action: 'type', expectText: 'zoom', success: 'Encontraste o Zoom.' },
      confirmSearch,
      { instruction: 'Clica em **Zoom** para abrir a página da aplicação.', hint: 'Escolhe o cartão com o nome da aplicação nos resultados.', target: 'app:zoom', action: 'click', success: 'A página da aplicação abriu.' },
      getApp,
    ],
  },
  {
    id: 'st-6', app: 'store', difficulty: 1,
    title: 'Procurar o Netflix',
    goal: 'Procura o Netflix e abre a página para veres os detalhes.',
    help: [STORE_HELP],
    steps: [
      { instruction: 'Procura por: **Netflix**', hint: 'Escreve na barra de pesquisa em cima.', target: 'search', action: 'type', expectText: 'netflix', success: 'Encontraste o Netflix.' },
      confirmSearch,
      { instruction: 'Clica no **Netflix** para ver os detalhes.', hint: 'O ícone vermelho do Netflix.', target: 'app:netflix', action: 'click', success: 'Estás a ver a página do Netflix.' },
    ],
  },
  {
    id: 'st-7', app: 'store', difficulty: 2,
    title: 'Obter o Spotify pela pesquisa',
    goal: 'Procura o Spotify e instala-o diretamente.',
    help: [STORE_HELP],
    steps: [
      { instruction: 'Procura por: **Spotify**', hint: 'Escreve na barra de pesquisa em cima.', target: 'search', action: 'type', expectText: 'spotify', success: 'Encontraste o Spotify.' },
      confirmSearch,
      { instruction: 'Clica em **Spotify** para abrir a página da aplicação.', hint: 'Escolhe o cartão com o nome da aplicação nos resultados.', target: 'app:spotify', action: 'click', success: 'A página da aplicação abriu.' },
      getApp,
    ],
  },
  {
    id: 'st-8', app: 'store', difficulty: 2,
    title: 'Instalar o WhatsApp pela página',
    goal: 'Abre a página do WhatsApp e instala-o a partir de lá.',
    help: [STORE_HELP],
    steps: [
      { instruction: 'Clica no **WhatsApp** para abrir a página.', hint: 'O ícone verde do WhatsApp na lista.', target: 'app:whatsapp', action: 'click', success: 'Estás na página do WhatsApp.' },
      getApp,
    ],
  },
  {
    id: 'st-9', app: 'store', difficulty: 3,
    title: 'Procurar, abrir e instalar',
    goal: 'Procura o Zoom, abre a página dele e instala-o.',
    help: [STORE_HELP],
    steps: [
      { instruction: 'Procura por: **Zoom**', hint: 'Escreve na barra de pesquisa em cima.', target: 'search', action: 'type', expectText: 'zoom', success: 'Encontraste o Zoom.' },
      confirmSearch,
      { instruction: 'Clica no **Zoom** para abrir a página.', hint: 'O nome ou ícone do Zoom na lista.', target: 'app:zoom', action: 'click', success: 'Estás na página do Zoom.' },
      getApp,
    ],
  },
  {
    id: 'st-10', app: 'store', difficulty: 3,
    title: 'Instalar e abrir uma aplicação',
    goal: 'Instala o Netflix e, quando estiver pronto, abre-o.',
    help: [STORE_HELP],
    steps: [
      { instruction: 'Clica no **Netflix** para abrir a página.', hint: 'O ícone vermelho do Netflix na lista.', target: 'app:netflix', action: 'click', success: 'Estás na página do Netflix.' },
      getApp,
      { instruction: 'Espera que termine e clica em **Abrir**.', hint: 'Depois de instalar, o botão passa a dizer "Abrir". Espera um segundo.', target: 'btn:open', action: 'click', success: 'Excelente! Instalaste e abriste a aplicação.' },
    ],
  },
];
