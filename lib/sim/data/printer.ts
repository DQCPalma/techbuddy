import type { SimScenario, SimStep } from '../types';
import { CONFIRM_PRINT, FILE_STEP, PRINT_HELP, PRINT_STEP } from './office-steps';

const printerProperties: SimStep = {
  instruction: 'Clica em **Propriedades da Impressora**.',
  hint: 'A opção está por baixo do nome da impressora.',
  target: 'btn:printer-properties', action: 'click', success: 'Já podes mudar as definições desta impressora.',
};
const acceptProperties: SimStep = {
  instruction: 'Clica em **OK** para guardar a opção de cor.',
  hint: 'O botão está no fundo da caixa de propriedades.',
  target: 'dialog:properties-ok', action: 'click', success: 'Definição de cor aplicada.',
};

// IMPRESSORA — 10 cenários reais de impressão de documentos.
export const printer: SimScenario[] = [
  {
    id: 'pr-1', app: 'printer', difficulty: 1,
    title: 'Imprimir um documento',
    goal: 'Imprime a carta tal como está.',
    help: [PRINT_HELP],
    steps: [
      FILE_STEP,
      PRINT_STEP,
      CONFIRM_PRINT,
    ],
  },
  {
    id: 'pr-2', app: 'printer', difficulty: 1,
    title: 'Imprimir a preto e branco',
    goal: 'Poupa tinta imprimindo a preto e branco.',
    help: [PRINT_HELP],
    steps: [
      FILE_STEP,
      PRINT_STEP,
      printerProperties,
      { instruction: 'Escolhe **Preto e branco**.', hint: 'Na opção «Cor», clica em “Preto e branco”.', target: 'opt:bw', action: 'click', success: 'Vai imprimir a preto e branco.' },
      acceptProperties,
      CONFIRM_PRINT,
    ],
  },
  {
    id: 'pr-3', app: 'printer', difficulty: 2,
    title: 'Imprimir várias cópias',
    goal: 'Faz 3 cópias da carta.',
    help: [PRINT_HELP],
    steps: [
      FILE_STEP,
      PRINT_STEP,
      { instruction: 'No **campo «Cópias»**, escreve: **3**', hint: 'A caixinha “Cópias”.', target: 'field:copies', action: 'type', expectText: '3', success: 'Vai fazer 3 cópias.' },
      CONFIRM_PRINT,
    ],
  },
  {
    id: 'pr-4', app: 'printer', difficulty: 2,
    title: 'Imprimir a cores',
    goal: 'Pratica a impressão a cores.',
    help: [PRINT_HELP],
    steps: [
      FILE_STEP,
      PRINT_STEP,
      printerProperties,
      { instruction: 'Escolhe **A cores**.', hint: 'Na opção «Cor», clica em “A cores”.', target: 'opt:color', action: 'click', success: 'Vai imprimir a cores.' },
      acceptProperties,
      CONFIRM_PRINT,
    ],
  },
  {
    id: 'pr-5', app: 'printer', difficulty: 2,
    title: 'Imprimir só algumas páginas',
    goal: 'Imprime apenas as páginas 1 e 2.',
    help: [PRINT_HELP],
    steps: [
      FILE_STEP,
      PRINT_STEP,
      { instruction: 'Em **Páginas**, escreve **1-2**', hint: 'Na caixinha pequena, escreve 1-2.', target: 'field:pages', action: 'type', expectText: '1-2', success: 'Vai imprimir só essas páginas.' },
      CONFIRM_PRINT,
    ],
  },
  {
    id: 'pr-6', app: 'printer', difficulty: 1,
    title: 'Cancelar a impressão',
    goal: 'Mudaste de ideias — cancela a impressão.',
    help: [PRINT_HELP],
    steps: [
      FILE_STEP,
      PRINT_STEP,
      { instruction: 'Clica na **seta para trás** para voltar à carta.', hint: 'Procura a seta no canto superior esquerdo, acima de «Imprimir».', target: 'btn:cancelprint', action: 'click', success: 'Voltaste à carta sem a imprimir.' },
    ],
  },
  {
    id: 'pr-7', app: 'printer', difficulty: 2,
    title: 'Duas cópias a preto e branco',
    goal: 'Faz 2 cópias e poupa tinta (preto e branco).',
    help: [PRINT_HELP],
    steps: [
      FILE_STEP,
      PRINT_STEP,
      { instruction: 'No campo «Cópias» escreve: **2**', hint: 'A caixinha “Cópias”.', target: 'field:copies', action: 'type', expectText: '2', success: 'Duas cópias.' },
      printerProperties,
      { instruction: 'Escolhe **Preto e branco**.', hint: 'Na opção «Cor».', target: 'opt:bw', action: 'click', success: 'A preto e branco.' },
      acceptProperties,
      CONFIRM_PRINT,
    ],
  },
  {
    id: 'pr-8', app: 'printer', difficulty: 1,
    title: 'Abrir a janela de impressão',
    goal: 'Aprende a abrir as opções e escolher todas as páginas.',
    help: [PRINT_HELP],
    steps: [
      FILE_STEP,
      PRINT_STEP,
      { instruction: 'Abre a lista em **Definições** e escolhe **Imprimir Todas as Páginas**.', hint: 'A opção está por baixo de «Definições».', target: 'opt:allpages', action: 'click', success: 'Vai imprimir tudo.' },
    ],
  },
  {
    id: 'pr-9', app: 'printer', difficulty: 3,
    title: 'Imprimir uma carta completa',
    goal: 'Escolhe cópias, cor e páginas e imprime.',
    help: [PRINT_HELP],
    steps: [
      FILE_STEP,
      PRINT_STEP,
      { instruction: 'No campo «Cópias» escreve: **2**', hint: 'A caixinha “Cópias”.', target: 'field:copies', action: 'type', expectText: '2', success: 'Duas cópias.' },
      printerProperties,
      { instruction: 'Escolhe **A cores**.', hint: 'Na opção «Cor».', target: 'opt:color', action: 'click', success: 'A cores.' },
      acceptProperties,
      { instruction: 'Escolhe **Imprimir Todas as Páginas**.', hint: 'Na opção “Páginas”.', target: 'opt:allpages', action: 'click', success: 'Todas as páginas.' },
      CONFIRM_PRINT,
    ],
  },
  {
    id: 'pr-10', app: 'printer', difficulty: 3,
    title: 'Imprimir páginas certas a preto',
    goal: 'Imprime 2 cópias da página 2, a preto e branco.',
    help: [PRINT_HELP],
    steps: [
      FILE_STEP,
      PRINT_STEP,
      printerProperties,
      { instruction: 'Escolhe **Preto e branco**.', hint: 'Na opção «Cor».', target: 'opt:bw', action: 'click', success: 'A preto e branco.' },
      acceptProperties,
      { instruction: 'Em **Páginas**, escreve **2**', hint: 'Na caixinha pequena.', target: 'field:pages', action: 'type', expectText: '2', success: 'Só a página 2.' },
      { instruction: 'No campo «Cópias» escreve: **2**', hint: 'A caixinha “Cópias”.', target: 'field:copies', action: 'type', expectText: '2', success: 'Duas cópias.' },
      CONFIRM_PRINT,
    ],
  },
];
