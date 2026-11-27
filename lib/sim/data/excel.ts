import type { SimScenario } from '../types';

// EXCEL — 10 cenários reais de folha de cálculo (contas da casa).
export const excel: SimScenario[] = [
  {
    id: 'xl-1', app: 'excel', difficulty: 1,
    title: 'Escrever numa célula',
    goal: 'Escreve uma palavra na primeira célula.',
    steps: [
      { instruction: 'Clica na célula **A1** (canto superior esquerdo da grelha).', hint: 'A primeira caixinha da tabela, coluna A, linha 1.', target: 'cell:A1', action: 'click', success: 'Célula A1 selecionada.' },
      { instruction: 'Escreve: **Despesas**', hint: 'Depois de clicar, escreve diretamente.', target: 'cell:A1', action: 'type', expectText: 'despesas', success: 'Escreveste na célula!' },
    ],
  },
  {
    id: 'xl-2', app: 'excel', difficulty: 1,
    title: 'Escrever um número',
    goal: 'Mete um valor em euros numa célula.',
    steps: [
      { instruction: 'Clica na célula **B1**.', hint: 'Coluna B, linha 1 (a segunda coluna).', target: 'cell:B1', action: 'click', success: 'B1 selecionada.' },
      { instruction: 'Escreve o valor: **100**', hint: 'Escreve o número diretamente.', target: 'cell:B1', action: 'type', expectText: '100', success: 'Valor escrito!' },
    ],
  },
  {
    id: 'xl-3', app: 'excel', difficulty: 2,
    title: 'Preencher duas células',
    goal: 'Escreve o nome de duas despesas, uma por linha.',
    steps: [
      { instruction: 'Clica na célula **A1**.', hint: 'Primeira caixinha da grelha.', target: 'cell:A1', action: 'click', success: 'A1 selecionada.' },
      { instruction: 'Escreve: **Água**', hint: 'Escreve diretamente.', target: 'cell:A1', action: 'type', expectText: 'agua', success: 'Escrito.' },
      { instruction: 'Clica na célula **A2** (por baixo).', hint: 'A caixinha logo abaixo da A1.', target: 'cell:A2', action: 'click', success: 'A2 selecionada.' },
      { instruction: 'Escreve: **Luz**', hint: 'Escreve diretamente.', target: 'cell:A2', action: 'type', expectText: 'luz', success: 'Boa! Já tens duas despesas.' },
    ],
  },
  {
    id: 'xl-4', app: 'excel', difficulty: 2,
    title: 'Somar valores',
    goal: 'Soma automaticamente uma coluna de valores.',
    data: { cells: { A1: '50', A2: '30', A3: '20' } },
    steps: [
      { instruction: 'Clica na célula **A4** (logo abaixo dos números).', hint: 'A caixinha vazia por baixo do 20.', target: 'cell:A4', action: 'click', success: 'A4 selecionada.' },
      { instruction: 'Clica no botão **Soma** (o símbolo Σ).', hint: 'O botão “Soma” na barra verde de cima.', target: 'btn:sum', action: 'click', success: 'Somou tudo: deu 100!' },
      { instruction: 'Clica em **Guardar** (a disquete).', hint: 'O primeiro botão da barra verde.', target: 'btn:save', action: 'click', success: 'Guardado!' },
    ],
  },
  {
    id: 'xl-5', app: 'excel', difficulty: 2,
    title: 'Pôr um valor em euros',
    goal: 'Mostra um valor com o símbolo do euro.',
    data: { cells: { A1: '50' }, selected: 'A1' },
    steps: [
      { instruction: 'Clica no botão **euro** (€) para formatar o valor.', hint: 'O botão com o símbolo €, na barra verde.', target: 'btn:currency', action: 'click', success: 'Ficou “50 €”!' },
      { instruction: 'Clica em **Guardar**.', hint: 'A disquete.', target: 'btn:save', action: 'click', success: 'Guardado!' },
    ],
  },
  {
    id: 'xl-6', app: 'excel', difficulty: 2,
    title: 'Lista de compras',
    goal: 'Escreve um produto e a quantidade em células ao lado.',
    steps: [
      { instruction: 'Clica na célula **A1**.', hint: 'Primeira caixinha.', target: 'cell:A1', action: 'click', success: 'A1 selecionada.' },
      { instruction: 'Escreve: **Pão**', hint: 'Escreve diretamente.', target: 'cell:A1', action: 'type', expectText: 'pao', success: 'Escrito.' },
      { instruction: 'Clica na célula **B1** (ao lado).', hint: 'A caixinha à direita da A1.', target: 'cell:B1', action: 'click', success: 'B1 selecionada.' },
      { instruction: 'Escreve a quantidade: **2**', hint: 'Escreve o número.', target: 'cell:B1', action: 'type', expectText: '2', success: 'Lista começada!' },
    ],
  },
  {
    id: 'xl-7', app: 'excel', difficulty: 1,
    title: 'Guardar a folha',
    goal: 'Seleciona uma célula e guarda o teu trabalho.',
    data: { cells: { A1: 'Contas', B1: 'Valor' } },
    steps: [
      { instruction: 'Clica na célula **A1**.', hint: 'A primeira caixinha, onde diz “Contas”.', target: 'cell:A1', action: 'click', success: 'Selecionada.' },
      { instruction: 'Clica em **Guardar** (a disquete).', hint: 'O primeiro botão da barra verde.', target: 'btn:save', action: 'click', success: 'Folha guardada!' },
    ],
  },
  {
    id: 'xl-8', app: 'excel', difficulty: 2,
    title: 'Corrigir um valor',
    goal: 'Muda um valor que estava errado numa célula.',
    data: { cells: { A1: 'Luz', B1: '10' } },
    steps: [
      { instruction: 'Clica na célula **B1** (onde está o 10).', hint: 'A caixinha com o valor 10.', target: 'cell:B1', action: 'click', success: 'B1 selecionada.' },
      { instruction: 'Escreve o valor certo: **15**', hint: 'Escreve por cima do que estava.', target: 'cell:B1', action: 'type', expectText: '15', success: 'Valor corrigido!' },
      { instruction: 'Clica em **Guardar**.', hint: 'A disquete.', target: 'btn:save', action: 'click', success: 'Guardado!' },
    ],
  },
  {
    id: 'xl-9', app: 'excel', difficulty: 3,
    title: 'Orçamento do mês',
    goal: 'Escreve duas despesas, os valores e soma tudo.',
    steps: [
      { instruction: 'Clica na célula **A1** e escreve: **Renda**', hint: 'Primeira caixinha; clica e escreve.', target: 'cell:A1', action: 'click', success: 'A1 selecionada.' },
      { instruction: 'Escreve: **Renda**', hint: 'Escreve diretamente.', target: 'cell:A1', action: 'type', expectText: 'renda', success: 'Escrito.' },
      { instruction: 'Clica na célula **B1** e escreve o valor **400**.', hint: 'A caixinha à direita da A1.', target: 'cell:B1', action: 'click', success: 'B1 selecionada.' },
      { instruction: 'Escreve: **400**', hint: 'Escreve o número.', target: 'cell:B1', action: 'type', expectText: '400', success: 'Escrito.' },
      { instruction: 'Clica na célula **B2** e escreve **100** (outra despesa).', hint: 'A caixinha por baixo do 400.', target: 'cell:B2', action: 'click', success: 'B2 selecionada.' },
      { instruction: 'Escreve: **100**', hint: 'Escreve o número.', target: 'cell:B2', action: 'type', expectText: '100', success: 'Escrito.' },
      { instruction: 'Clica na célula **B3** e depois na **Soma** (Σ).', hint: 'Primeiro a caixinha abaixo do 100.', target: 'cell:B3', action: 'click', success: 'B3 selecionada.' },
      { instruction: 'Clica em **Soma** (Σ) para somar as despesas.', hint: 'O botão “Soma” na barra verde.', target: 'btn:sum', action: 'click', success: 'Total do mês: 500!' },
    ],
  },
  {
    id: 'xl-10', app: 'excel', difficulty: 3,
    title: 'Somar e mostrar em euros',
    goal: 'Soma os valores e mostra o total com o símbolo do euro.',
    data: { cells: { A1: '120', A2: '80' } },
    steps: [
      { instruction: 'Clica na célula **A3** (abaixo dos valores).', hint: 'A caixinha vazia por baixo do 80.', target: 'cell:A3', action: 'click', success: 'A3 selecionada.' },
      { instruction: 'Clica em **Soma** (Σ).', hint: 'O botão “Soma” na barra verde.', target: 'btn:sum', action: 'click', success: 'Deu 200.' },
      { instruction: 'Clica no botão **euro** (€).', hint: 'O símbolo € na barra verde.', target: 'btn:currency', action: 'click', success: 'Ficou “200 €”.' },
      { instruction: 'Clica em **Guardar**.', hint: 'A disquete.', target: 'btn:save', action: 'click', success: 'Tudo somado e guardado!' },
    ],
  },
];
