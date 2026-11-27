import type { SimScenario } from '../types';

// IMPRESSORA — 10 cenários reais de impressão de documentos.
export const printer: SimScenario[] = [
  {
    id: 'pr-1', app: 'printer', difficulty: 1,
    title: 'Imprimir um documento',
    goal: 'Imprime a carta tal como está.',
    steps: [
      { instruction: 'Clica no botão azul **Imprimir**.', hint: 'O botão azul com uma impressora, em cima.', target: 'btn:print', action: 'click', success: 'Abriu a janela de impressão.' },
      { instruction: 'Confirma clicando em **Imprimir**.', hint: 'O botão azul “Imprimir” no fundo da janela.', target: 'btn:confirmprint', action: 'click', success: 'A carta foi impressa!' },
    ],
  },
  {
    id: 'pr-2', app: 'printer', difficulty: 1,
    title: 'Imprimir a preto e branco',
    goal: 'Poupa tinta imprimindo a preto e branco.',
    steps: [
      { instruction: 'Clica em **Imprimir** para abrir as opções.', hint: 'O botão azul em cima.', target: 'btn:print', action: 'click', success: 'Janela aberta.' },
      { instruction: 'Escolhe **Preto e branco**.', hint: 'Na opção “Cor”, clica em “Preto e branco”.', target: 'opt:bw', action: 'click', success: 'Vai imprimir a preto e branco.' },
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul no fundo.', target: 'btn:confirmprint', action: 'click', success: 'Impresso a preto e branco!' },
    ],
  },
  {
    id: 'pr-3', app: 'printer', difficulty: 2,
    title: 'Imprimir várias cópias',
    goal: 'Faz 3 cópias da carta.',
    steps: [
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul em cima.', target: 'btn:print', action: 'click', success: 'Janela aberta.' },
      { instruction: 'No **número de cópias**, escreve: **3**', hint: 'A caixinha “Número de cópias”.', target: 'field:copies', action: 'type', expectText: '3', success: 'Vai fazer 3 cópias.' },
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul no fundo.', target: 'btn:confirmprint', action: 'click', success: 'Três cópias impressas!' },
    ],
  },
  {
    id: 'pr-4', app: 'printer', difficulty: 2,
    title: 'Imprimir a cores',
    goal: 'Imprime uma foto a cores.',
    steps: [
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul em cima.', target: 'btn:print', action: 'click', success: 'Janela aberta.' },
      { instruction: 'Escolhe **A cores**.', hint: 'Na opção “Cor”, clica em “A cores”.', target: 'opt:color', action: 'click', success: 'Vai imprimir a cores.' },
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul no fundo.', target: 'btn:confirmprint', action: 'click', success: 'Impresso a cores!' },
    ],
  },
  {
    id: 'pr-5', app: 'printer', difficulty: 2,
    title: 'Imprimir só algumas páginas',
    goal: 'Imprime apenas as páginas 1 e 2.',
    steps: [
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul em cima.', target: 'btn:print', action: 'click', success: 'Janela aberta.' },
      { instruction: 'Escolhe **Intervalo** de páginas.', hint: 'Na opção “Páginas”, clica em “Intervalo”.', target: 'opt:range', action: 'click', success: 'Apareceu a caixa das páginas.' },
      { instruction: 'Escreve: **1-2**', hint: 'Na caixinha pequena, escreve 1-2.', target: 'field:pages', action: 'type', expectText: '1', success: 'Vai imprimir só essas páginas.' },
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul no fundo.', target: 'btn:confirmprint', action: 'click', success: 'Páginas 1 e 2 impressas!' },
    ],
  },
  {
    id: 'pr-6', app: 'printer', difficulty: 1,
    title: 'Cancelar a impressão',
    goal: 'Mudaste de ideias — cancela a impressão.',
    steps: [
      { instruction: 'Clica em **Imprimir** para abrir a janela.', hint: 'O botão azul em cima.', target: 'btn:print', action: 'click', success: 'Janela aberta.' },
      { instruction: 'Clica em **Cancelar**.', hint: 'O botão “Cancelar” no fundo da janela.', target: 'btn:cancelprint', action: 'click', success: 'Impressão cancelada.' },
    ],
  },
  {
    id: 'pr-7', app: 'printer', difficulty: 2,
    title: 'Duas cópias a preto e branco',
    goal: 'Faz 2 cópias e poupa tinta (preto e branco).',
    steps: [
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul em cima.', target: 'btn:print', action: 'click', success: 'Janela aberta.' },
      { instruction: 'No número de cópias escreve: **2**', hint: 'A caixinha “Número de cópias”.', target: 'field:copies', action: 'type', expectText: '2', success: 'Duas cópias.' },
      { instruction: 'Escolhe **Preto e branco**.', hint: 'Na opção “Cor”.', target: 'opt:bw', action: 'click', success: 'A preto e branco.' },
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul no fundo.', target: 'btn:confirmprint', action: 'click', success: 'Feito!' },
    ],
  },
  {
    id: 'pr-8', app: 'printer', difficulty: 1,
    title: 'Abrir a janela de impressão',
    goal: 'Aprende a abrir as opções e escolher todas as páginas.',
    steps: [
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul em cima.', target: 'btn:print', action: 'click', success: 'Janela aberta.' },
      { instruction: 'Confirma que vais imprimir **Todas** as páginas.', hint: 'Na opção “Páginas”, clica em “Todas”.', target: 'opt:allpages', action: 'click', success: 'Vai imprimir tudo.' },
    ],
  },
  {
    id: 'pr-9', app: 'printer', difficulty: 3,
    title: 'Imprimir uma carta completa',
    goal: 'Escolhe cópias, cor e páginas e imprime.',
    steps: [
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul em cima.', target: 'btn:print', action: 'click', success: 'Janela aberta.' },
      { instruction: 'No número de cópias escreve: **1**', hint: 'A caixinha “Número de cópias”.', target: 'field:copies', action: 'type', expectText: '1', success: 'Uma cópia.' },
      { instruction: 'Escolhe **A cores**.', hint: 'Na opção “Cor”.', target: 'opt:color', action: 'click', success: 'A cores.' },
      { instruction: 'Escolhe **Todas** as páginas.', hint: 'Na opção “Páginas”.', target: 'opt:allpages', action: 'click', success: 'Todas as páginas.' },
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul no fundo.', target: 'btn:confirmprint', action: 'click', success: 'Carta impressa com tudo certo!' },
    ],
  },
  {
    id: 'pr-10', app: 'printer', difficulty: 3,
    title: 'Imprimir páginas certas a preto',
    goal: 'Imprime 2 cópias da página 2, a preto e branco.',
    steps: [
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul em cima.', target: 'btn:print', action: 'click', success: 'Janela aberta.' },
      { instruction: 'Escolhe **Preto e branco**.', hint: 'Na opção “Cor”.', target: 'opt:bw', action: 'click', success: 'A preto e branco.' },
      { instruction: 'Escolhe **Intervalo** de páginas.', hint: 'Na opção “Páginas”.', target: 'opt:range', action: 'click', success: 'Caixa das páginas à vista.' },
      { instruction: 'Escreve a página: **2**', hint: 'Na caixinha pequena.', target: 'field:pages', action: 'type', expectText: '2', success: 'Só a página 2.' },
      { instruction: 'No número de cópias escreve: **2**', hint: 'A caixinha “Número de cópias”.', target: 'field:copies', action: 'type', expectText: '2', success: 'Duas cópias.' },
      { instruction: 'Clica em **Imprimir**.', hint: 'O botão azul no fundo.', target: 'btn:confirmprint', action: 'click', success: 'Tudo impresso como querias!' },
    ],
  },
];
