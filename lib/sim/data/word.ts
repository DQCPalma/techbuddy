import type { SimScenario, SimStep } from '../types';
import { CONFIRM_PRINT, FILE_STEP, PRINT_HELP, PRINT_STEP, SAVE_STEPS, WORD_HELP } from './office-steps';

const selectAll: SimStep = {
  instruction: 'Clica no texto e carrega em **Ctrl+A** para o selecionar.',
  hint: 'Mantém a tecla Ctrl premida e carrega em A. O texto selecionado fica marcado.',
  target: 'field:doc', action: 'key', key: 'Ctrl+A', success: 'Texto selecionado.',
};

// WORD — 10 cenários reais de escrita e formatação de texto.
export const word: SimScenario[] = [
  {
    id: 'wd-1', app: 'word', difficulty: 1,
    title: 'Escrever e guardar',
    goal: 'Escreve uma frase e guarda o documento.',
    help: [WORD_HELP],
    steps: [
      { instruction: 'Clica na folha branca e escreve: **Olá, este é o meu primeiro texto.**', hint: 'A folha branca grande no meio.', target: 'field:doc', action: 'type', expectText: 'ola, este e o meu primeiro texto', success: 'Texto escrito.' },
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'wd-2', app: 'word', difficulty: 1,
    title: 'Pôr o texto em negrito',
    goal: 'Destaca o texto deixando-o mais escuro (negrito).',
    help: [WORD_HELP],
    data: { text: 'Lista de compras da semana' },
    steps: [
      selectAll,
      { instruction: 'Clica no botão **Negrito** (a letra N).', hint: 'O botão com um “N” a cheio, na barra de cima.', target: 'btn:bold', action: 'click', success: 'O texto ficou em negrito!' },
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'wd-3', app: 'word', difficulty: 1,
    title: 'Aumentar o tamanho da letra',
    goal: 'Deixa a letra maior para ler melhor.',
    help: [WORD_HELP],
    data: { text: 'Receita do bolo de laranja' },
    steps: [
      selectAll,
      { instruction: 'Clica no botão de **Aumentar tamanho do tipo de letra** (o A grande).', hint: 'O botão com a letra “A”, na barra de cima.', target: 'btn:fontsize', action: 'click', success: 'A letra ficou maior!' },
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'wd-4', app: 'word', difficulty: 2,
    title: 'Centrar um título',
    goal: 'Coloca o título ao centro da página.',
    help: [WORD_HELP],
    data: { text: 'As minhas receitas' },
    steps: [
      { instruction: 'Clica em **Centrar** para pôr o texto ao meio.', hint: 'O botão com linhas centradas, no grupo de alinhamento.', target: 'btn:align-center', action: 'click', success: 'O texto ficou centrado!' },
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'wd-5', app: 'word', difficulty: 2,
    title: 'Começar uma carta',
    goal: 'Escreve o início de uma carta formal.',
    help: [WORD_HELP],
    steps: [
      { instruction: 'Escreve na folha: **Exma. Senhora, venho por este meio...**', hint: 'Clica na folha branca e escreve.', target: 'field:doc', action: 'type', expectText: 'exma. senhora, venho por este meio', success: 'Começo da carta escrito.' },
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'wd-6', app: 'word', difficulty: 2,
    title: 'Sublinhar texto',
    goal: 'Sublinha o texto para o destacar.',
    help: [WORD_HELP],
    data: { text: 'Importante: consulta no dia 7' },
    steps: [
      selectAll,
      { instruction: 'Clica em **Sublinhado** (o S com um traço por baixo).', hint: 'O botão “S” sublinhado, ao lado do negrito e itálico.', target: 'btn:underline', action: 'click', success: 'O texto ficou sublinhado!' },
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'wd-7', app: 'word', difficulty: 2,
    title: 'Fazer uma lista',
    goal: 'Cria uma lista com pontos (marcadores).',
    help: [WORD_HELP],
    steps: [
      { instruction: 'Clica no botão de **Marcas** (os pontinhos).', hint: 'O botão com três pontos e linhas, na barra de cima.', target: 'btn:bullets', action: 'click', success: 'A lista começou.' },
      { instruction: 'Agora escreve: **Leite, pão, fruta**', hint: 'Escreve na folha branca.', target: 'field:doc', action: 'type', expectText: 'leite, pao, fruta', success: 'Lista de compras pronta!' },
    ],
  },
  {
    id: 'wd-8', app: 'word', difficulty: 2,
    title: 'Pôr em itálico',
    goal: 'Deixa o texto inclinado (itálico).',
    help: [WORD_HELP],
    data: { text: 'Com os melhores cumprimentos' },
    steps: [
      selectAll,
      { instruction: 'Clica em **Itálico** (o I inclinado).', hint: 'O botão “I” inclinado, ao lado do negrito.', target: 'btn:italic', action: 'click', success: 'O texto ficou em itálico!' },
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'wd-9', app: 'word', difficulty: 3,
    title: 'Fazer um título bonito',
    goal: 'Escreve um título e formata-o: grande, negrito e centrado.',
    help: [WORD_HELP],
    steps: [
      { instruction: 'Escreve o título: **A Nossa Família**', hint: 'Clica na folha e escreve.', target: 'field:doc', action: 'type', expectText: 'a nossa familia', success: 'Título escrito.' },
      selectAll,
      { instruction: 'Clica em **Negrito**.', hint: 'O “N” a cheio.', target: 'btn:bold', action: 'click', success: 'Negrito aplicado.' },
      { instruction: 'Clica em **aumentar a letra**.', hint: 'O botão com a letra “A”.', target: 'btn:fontsize', action: 'click', success: 'Letra maior.' },
      { instruction: 'Clica em **Centrar**.', hint: 'Botão com linhas centradas.', target: 'btn:align-center', action: 'click', success: 'Centrado.' },
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'wd-10', app: 'word', difficulty: 3,
    title: 'Escrever e imprimir uma carta',
    goal: 'Escreve uma carta, guarda e envia para a impressora.',
    help: [WORD_HELP, PRINT_HELP],
    steps: [
      { instruction: 'Escreve na folha: **Exma. Senhora, solicito a atualização dos meus dados.**', hint: 'Clica na folha branca e escreve.', target: 'field:doc', action: 'type', expectText: 'exma. senhora, solicito a atualizacao dos meus dados', success: 'Carta escrita.' },
      ...SAVE_STEPS,
      FILE_STEP,
      PRINT_STEP,
      CONFIRM_PRINT,
    ],
  },
];
