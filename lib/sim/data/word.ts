import type { SimScenario } from '../types';

// WORD — 10 cenários reais de escrita e formatação de texto.
export const word: SimScenario[] = [
  {
    id: 'wd-1', app: 'word', difficulty: 1,
    title: 'Escrever e guardar',
    goal: 'Escreve uma frase e guarda o documento.',
    steps: [
      { instruction: 'Clica na folha branca e escreve: **Olá, este é o meu primeiro texto.**', hint: 'A folha branca grande no meio.', target: 'field:doc', action: 'type', expectText: 'ola', success: 'Texto escrito.' },
      { instruction: 'Clica em **Guardar** (o disquete).', hint: 'O primeiro botão da barra de cima, parece uma disquete.', target: 'btn:save', action: 'click', success: 'Documento guardado!' },
    ],
  },
  {
    id: 'wd-2', app: 'word', difficulty: 1,
    title: 'Pôr o texto em negrito',
    goal: 'Destaca o texto deixando-o mais escuro (negrito).',
    data: { text: 'Lista de compras da semana' },
    steps: [
      { instruction: 'Clica no botão **Negrito** (a letra N).', hint: 'O botão com um “N” a cheio, na barra de cima.', target: 'btn:bold', action: 'click', success: 'O texto ficou em negrito!' },
      { instruction: 'Agora clica em **Guardar**.', hint: 'A disquete, no início da barra.', target: 'btn:save', action: 'click', success: 'Guardado!' },
    ],
  },
  {
    id: 'wd-3', app: 'word', difficulty: 1,
    title: 'Aumentar o tamanho da letra',
    goal: 'Deixa a letra maior para ler melhor.',
    data: { text: 'Receita do bolo de laranja' },
    steps: [
      { instruction: 'Clica no botão de **aumentar a letra** (o A grande).', hint: 'O botão com a letra “A”, na barra de cima.', target: 'btn:fontsize', action: 'click', success: 'A letra ficou maior!' },
      { instruction: 'Clica em **Guardar**.', hint: 'A disquete.', target: 'btn:save', action: 'click', success: 'Guardado!' },
    ],
  },
  {
    id: 'wd-4', app: 'word', difficulty: 2,
    title: 'Centrar um título',
    goal: 'Coloca o título ao centro da página.',
    data: { text: 'As minhas receitas' },
    steps: [
      { instruction: 'Clica em **Centrar** para pôr o texto ao meio.', hint: 'O botão com linhas centradas, no grupo de alinhamento.', target: 'btn:align-center', action: 'click', success: 'O texto ficou centrado!' },
      { instruction: 'Clica em **Guardar**.', hint: 'A disquete.', target: 'btn:save', action: 'click', success: 'Guardado!' },
    ],
  },
  {
    id: 'wd-5', app: 'word', difficulty: 2,
    title: 'Começar uma carta',
    goal: 'Escreve o início de uma carta formal.',
    steps: [
      { instruction: 'Escreve na folha: **Exma. Senhora, venho por este meio...**', hint: 'Clica na folha branca e escreve.', target: 'field:doc', action: 'type', expectText: 'exma', success: 'Começo da carta escrito.' },
      { instruction: 'Guarda o documento clicando em **Guardar**.', hint: 'A disquete, na barra de cima.', target: 'btn:save', action: 'click', success: 'Carta guardada!' },
    ],
  },
  {
    id: 'wd-6', app: 'word', difficulty: 2,
    title: 'Sublinhar texto',
    goal: 'Sublinha o texto para o destacar.',
    data: { text: 'Importante: consulta no dia 7' },
    steps: [
      { instruction: 'Clica em **Sublinhado** (o S com um traço por baixo).', hint: 'O botão “S” sublinhado, ao lado do negrito e itálico.', target: 'btn:underline', action: 'click', success: 'O texto ficou sublinhado!' },
      { instruction: 'Clica em **Guardar**.', hint: 'A disquete.', target: 'btn:save', action: 'click', success: 'Guardado!' },
    ],
  },
  {
    id: 'wd-7', app: 'word', difficulty: 2,
    title: 'Fazer uma lista',
    goal: 'Cria uma lista com pontos (marcadores).',
    steps: [
      { instruction: 'Clica no botão de **Lista** (os pontinhos).', hint: 'O botão com três pontos e linhas, na barra de cima.', target: 'btn:bullets', action: 'click', success: 'A lista começou.' },
      { instruction: 'Agora escreve: **Leite, pão, fruta**', hint: 'Escreve na folha branca.', target: 'field:doc', action: 'type', expectText: 'leite', success: 'Lista de compras pronta!' },
    ],
  },
  {
    id: 'wd-8', app: 'word', difficulty: 2,
    title: 'Pôr em itálico',
    goal: 'Deixa o texto inclinado (itálico).',
    data: { text: 'Com os melhores cumprimentos' },
    steps: [
      { instruction: 'Clica em **Itálico** (o I inclinado).', hint: 'O botão “I” inclinado, ao lado do negrito.', target: 'btn:italic', action: 'click', success: 'O texto ficou em itálico!' },
      { instruction: 'Clica em **Guardar**.', hint: 'A disquete.', target: 'btn:save', action: 'click', success: 'Guardado!' },
    ],
  },
  {
    id: 'wd-9', app: 'word', difficulty: 3,
    title: 'Fazer um título bonito',
    goal: 'Escreve um título e formata-o: grande, negrito e centrado.',
    steps: [
      { instruction: 'Escreve o título: **A Nossa Família**', hint: 'Clica na folha e escreve.', target: 'field:doc', action: 'type', expectText: 'familia', success: 'Título escrito.' },
      { instruction: 'Clica em **Negrito**.', hint: 'O “N” a cheio.', target: 'btn:bold', action: 'click', success: 'Negrito aplicado.' },
      { instruction: 'Clica em **aumentar a letra**.', hint: 'O botão com a letra “A”.', target: 'btn:fontsize', action: 'click', success: 'Letra maior.' },
      { instruction: 'Clica em **Centrar**.', hint: 'Botão com linhas centradas.', target: 'btn:align-center', action: 'click', success: 'Centrado.' },
      { instruction: 'Clica em **Guardar**.', hint: 'A disquete.', target: 'btn:save', action: 'click', success: 'Título lindo e guardado!' },
    ],
  },
  {
    id: 'wd-10', app: 'word', difficulty: 3,
    title: 'Escrever e imprimir uma carta',
    goal: 'Escreve uma carta, guarda e envia para a impressora.',
    steps: [
      { instruction: 'Escreve na folha: **Exma. Senhora, solicito a atualização dos meus dados.**', hint: 'Clica na folha branca e escreve.', target: 'field:doc', action: 'type', expectText: 'solicito', success: 'Carta escrita.' },
      { instruction: 'Clica em **Guardar**.', hint: 'A disquete.', target: 'btn:save', action: 'click', success: 'Guardada.' },
      { instruction: 'Clica em **Imprimir** (a impressora).', hint: 'O botão com uma impressora, a seguir à disquete.', target: 'btn:print', action: 'click', success: 'A carta foi para a impressora!' },
    ],
  },
];
