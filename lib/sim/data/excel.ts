import type { SimHelpLink, SimScenario, SimStep } from '../types';
import { SAVE_STEPS } from './office-steps';

const EXCEL_HELP: SimHelpLink = {
  kind: 'article', label: 'Tarefas básicas no Excel', url: 'https://support.microsoft.com/pt-pt/excel/basic-tasks-in-excel',
};

function enterCell(cell: string, success: string): SimStep {
  return {
    instruction: 'Carrega em **Enter** para confirmar.',
    hint: 'A tecla Enter confirma o que escreveste e seleciona a célula de baixo.',
    target: 'cell:' + cell, action: 'key', key: 'Enter', success,
  };
}

const currencySteps: SimStep[] = [
  { instruction: 'Em **Base**, abre a lista **Geral**, no grupo «Número».', hint: 'Carrega na seta ao lado de «Geral».', target: 'btn:number-format', action: 'click', success: 'A lista de formatos abriu.' },
  { instruction: 'Seleciona **Moeda**.', hint: 'Procura «Moeda» na lista de formatos.', target: 'btn:currency', action: 'click', success: 'O Excel mostra o valor com o símbolo do euro.' },
];

// EXCEL — 10 cenários reais de folha de cálculo (contas da casa).
export const excel: SimScenario[] = [
  {
    id: 'xl-1', app: 'excel', difficulty: 1,
    title: 'Escrever numa célula',
    goal: 'Escreve uma palavra na primeira célula.',
    help: [EXCEL_HELP],
    steps: [
      { instruction: 'Clica na célula **A1** (canto superior esquerdo da grelha).', hint: 'A primeira caixinha da tabela, coluna A, linha 1.', target: 'cell:A1', action: 'click', success: 'Célula A1 selecionada.' },
      { instruction: 'Escreve: **Despesas**', hint: 'Depois de clicar, escreve diretamente.', target: 'cell:A1', action: 'type', expectText: 'despesas', success: 'Valor introduzido.' },
      enterCell('A1', 'Escreveste na célula!'),
    ],
  },
  {
    id: 'xl-2', app: 'excel', difficulty: 1,
    title: 'Escrever um número',
    goal: 'Mete um valor em euros numa célula.',
    help: [EXCEL_HELP],
    steps: [
      { instruction: 'Clica na célula **B1**.', hint: 'Coluna B, linha 1 (a segunda coluna).', target: 'cell:B1', action: 'click', success: 'B1 selecionada.' },
      { instruction: 'Escreve o valor: **100**', hint: 'Escreve o número diretamente.', target: 'cell:B1', action: 'type', expectText: '100', success: 'Valor introduzido.' },
      enterCell('B1', 'Valor escrito!'),
    ],
  },
  {
    id: 'xl-3', app: 'excel', difficulty: 2,
    title: 'Preencher duas células',
    goal: 'Escreve o nome de duas despesas, uma por linha.',
    help: [EXCEL_HELP],
    steps: [
      { instruction: 'Clica na célula **A1**.', hint: 'Primeira caixinha da grelha.', target: 'cell:A1', action: 'click', success: 'A1 selecionada.' },
      { instruction: 'Escreve: **Água**', hint: 'Escreve diretamente.', target: 'cell:A1', action: 'type', expectText: 'agua', success: 'Valor introduzido.' },
      enterCell('A1', 'Escrito.'),
      { instruction: 'Clica na célula **A2** (por baixo).', hint: 'A caixinha logo abaixo da A1.', target: 'cell:A2', action: 'click', success: 'A2 selecionada.' },
      { instruction: 'Escreve: **Luz**', hint: 'Escreve diretamente.', target: 'cell:A2', action: 'type', expectText: 'luz', success: 'Valor introduzido.' },
      enterCell('A2', 'Boa! Já tens duas despesas.'),
    ],
  },
  {
    id: 'xl-4', app: 'excel', difficulty: 2,
    title: 'Somar valores',
    goal: 'Soma automaticamente uma coluna de valores.',
    help: [EXCEL_HELP],
    data: { cells: { A1: '50', A2: '30', A3: '20' } },
    steps: [
      { instruction: 'Clica na célula **A4** (logo abaixo dos números).', hint: 'A caixinha vazia por baixo do 20.', target: 'cell:A4', action: 'click', success: 'A4 selecionada.' },
      { instruction: 'Clica em **Soma Automática** (Σ).', hint: 'O botão está no grupo «Edição», no separador «Base».', target: 'btn:sum', action: 'click', success: 'O Excel preencheu a fórmula.' },
      enterCell('A4', 'O total é 100.'),
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'xl-5', app: 'excel', difficulty: 2,
    title: 'Pôr um valor em euros',
    goal: 'Mostra um valor com o símbolo do euro.',
    help: [EXCEL_HELP],
    data: { cells: { A1: '50' }, selected: 'A1' },
    steps: [
      ...currencySteps,
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'xl-6', app: 'excel', difficulty: 2,
    title: 'Lista de compras',
    goal: 'Escreve um produto e a quantidade em células ao lado.',
    help: [EXCEL_HELP],
    steps: [
      { instruction: 'Clica na célula **A1**.', hint: 'Primeira caixinha.', target: 'cell:A1', action: 'click', success: 'A1 selecionada.' },
      { instruction: 'Escreve: **Pão**', hint: 'Escreve diretamente.', target: 'cell:A1', action: 'type', expectText: 'pao', success: 'Valor introduzido.' },
      enterCell('A1', 'Escrito.'),
      { instruction: 'Clica na célula **B1** (ao lado).', hint: 'A caixinha à direita da A1.', target: 'cell:B1', action: 'click', success: 'B1 selecionada.' },
      { instruction: 'Escreve a quantidade: **2**', hint: 'Escreve o número.', target: 'cell:B1', action: 'type', expectText: '2', success: 'Valor introduzido.' },
      enterCell('B1', 'Lista começada!'),
    ],
  },
  {
    id: 'xl-7', app: 'excel', difficulty: 1,
    title: 'Guardar a folha',
    goal: 'Seleciona uma célula e guarda o teu trabalho.',
    help: [EXCEL_HELP],
    data: { cells: { A1: 'Contas', B1: 'Valor' } },
    steps: [
      { instruction: 'Clica na célula **A1**.', hint: 'A primeira caixinha, onde diz “Contas”.', target: 'cell:A1', action: 'click', success: 'Selecionada.' },
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'xl-8', app: 'excel', difficulty: 2,
    title: 'Corrigir um valor',
    goal: 'Muda um valor que estava errado numa célula.',
    help: [EXCEL_HELP],
    data: { cells: { A1: 'Luz', B1: '10' } },
    steps: [
      { instruction: 'Clica na célula **B1** (onde está o 10).', hint: 'A caixinha com o valor 10.', target: 'cell:B1', action: 'click', success: 'B1 selecionada.' },
      { instruction: 'Escreve o valor certo: **15**', hint: 'Escreve por cima do que estava.', target: 'cell:B1', action: 'type', expectText: '15', success: 'Valor introduzido.' },
      enterCell('B1', 'Valor corrigido!'),
      ...SAVE_STEPS,
    ],
  },
  {
    id: 'xl-9', app: 'excel', difficulty: 3,
    title: 'Orçamento do mês',
    goal: 'Escreve os valores das despesas e calcula o total.',
    help: [EXCEL_HELP],
    steps: [
      { instruction: 'Clica na célula **A1**.', hint: 'Primeira caixinha; clica e escreve.', target: 'cell:A1', action: 'click', success: 'A1 selecionada.' },
      { instruction: 'Escreve: **Renda**', hint: 'Escreve diretamente.', target: 'cell:A1', action: 'type', expectText: 'renda', success: 'Valor introduzido.' },
      enterCell('A1', 'Escrito.'),
      { instruction: 'Clica na célula **B1**.', hint: 'A caixinha à direita da A1.', target: 'cell:B1', action: 'click', success: 'B1 selecionada.' },
      { instruction: 'Escreve: **400**', hint: 'Escreve o número.', target: 'cell:B1', action: 'type', expectText: '400', success: 'Valor introduzido.' },
      enterCell('B1', 'Escrito.'),
      { instruction: 'Clica na célula **B2**.', hint: 'A caixinha por baixo do 400.', target: 'cell:B2', action: 'click', success: 'B2 selecionada.' },
      { instruction: 'Escreve: **100**', hint: 'Escreve o número.', target: 'cell:B2', action: 'type', expectText: '100', success: 'Valor introduzido.' },
      enterCell('B2', 'Escrito.'),
      { instruction: 'Clica na célula **B3**, abaixo dos valores.', hint: 'Primeiro a caixinha abaixo do 100.', target: 'cell:B3', action: 'click', success: 'B3 selecionada.' },
      { instruction: 'Clica em **Soma Automática** (Σ).', hint: 'O botão está no grupo «Edição», no separador «Base».', target: 'btn:sum', action: 'click', success: 'O Excel preencheu a fórmula.' },
      enterCell('B3', 'O total é 500.'),
    ],
  },
  {
    id: 'xl-10', app: 'excel', difficulty: 3,
    title: 'Somar e mostrar em euros',
    goal: 'Soma os valores e mostra o total com o símbolo do euro.',
    help: [EXCEL_HELP],
    data: { cells: { A1: '120', A2: '80' } },
    steps: [
      { instruction: 'Clica na célula **A3** (abaixo dos valores).', hint: 'A caixinha vazia por baixo do 80.', target: 'cell:A3', action: 'click', success: 'A3 selecionada.' },
      { instruction: 'Clica em **Soma Automática** (Σ).', hint: 'O botão está no grupo «Edição», no separador «Base».', target: 'btn:sum', action: 'click', success: 'O Excel preencheu a fórmula.' },
      enterCell('A3', 'O total é 200.'),
      { instruction: 'Volta a selecionar a célula **A3**, onde apareceu o total.', hint: 'É a célula logo acima da que ficou selecionada.', target: 'cell:A3', action: 'click', success: 'O resultado está selecionado.' },
      ...currencySteps,
      ...SAVE_STEPS,
    ],
  },
];
