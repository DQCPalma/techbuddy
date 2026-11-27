import type { SimScenario } from '../types';

// GOOGLE KEEP — 10 cenários reais de notas e lembretes.
export const keep: SimScenario[] = [
  {
    id: 'kp-1', app: 'keep', difficulty: 1,
    title: 'Criar uma nota',
    goal: 'Cria uma nota nova com título e texto.',
    steps: [
      { instruction: 'Clica em **Criar uma nota...**', hint: 'A caixa comprida no topo que diz “Criar uma nota”.', target: 'btn:newnote', action: 'click', success: 'Nota aberta.' },
      { instruction: 'No **título**, escreve: **Compras**', hint: 'A primeira linha da nota.', target: 'field:notetitle', action: 'type', expectText: 'compras', success: 'Título escrito.' },
      { instruction: 'No texto, escreve: **Leite e pão**', hint: 'A caixa grande por baixo do título.', target: 'field:notebody', action: 'type', expectText: 'leite', success: 'Texto escrito.' },
      { instruction: 'Clica em **Fechar** para guardar a nota.', hint: 'O botão “Fechar” no canto da nota.', target: 'btn:savenote', action: 'click', success: 'Nota guardada!' },
    ],
  },
  {
    id: 'kp-2', app: 'keep', difficulty: 1,
    title: 'Escrever um lembrete',
    goal: 'Guarda um lembrete rápido.',
    steps: [
      { instruction: 'Clica em **Criar uma nota...**', hint: 'A caixa comprida no topo.', target: 'btn:newnote', action: 'click', success: 'Nota aberta.' },
      { instruction: 'Escreve o lembrete: **Ligar à médica amanhã**', hint: 'A caixa grande de texto.', target: 'field:notebody', action: 'type', expectText: 'ligar', success: 'Lembrete escrito.' },
      { instruction: 'Clica em **Fechar**.', hint: 'O botão “Fechar”.', target: 'btn:savenote', action: 'click', success: 'Lembrete guardado!' },
    ],
  },
  {
    id: 'kp-3', app: 'keep', difficulty: 1,
    title: 'Procurar uma nota',
    goal: 'Encontra depressa uma nota usando a pesquisa.',
    steps: [
      { instruction: 'Na barra de **Pesquisar**, escreve: **medicamentos**', hint: 'A caixa de pesquisa no topo.', target: 'search', action: 'type', expectText: 'medicamentos', success: 'A nota apareceu.' },
      { instruction: 'Clica na nota **Medicamentos** para a abrir.', hint: 'A nota que ficou à vista.', target: 'note:n1', action: 'click', success: 'Encontraste a nota!' },
    ],
  },
  {
    id: 'kp-4', app: 'keep', difficulty: 2,
    title: 'Fixar notas importantes',
    goal: 'Põe as notas importantes no topo com o alfinete.',
    steps: [
      { instruction: 'Fixa a nota **Medicamentos** clicando no **alfinete**.', hint: 'O ícone de alfinete no canto da nota.', target: 'pin:n1', action: 'click', success: 'Nota fixada no topo.' },
      { instruction: 'Fixa também a nota **Aniversários**.', hint: 'O alfinete no canto da outra nota.', target: 'pin:n2', action: 'click', success: 'As duas notas ficaram no topo!' },
    ],
  },
  {
    id: 'kp-5', app: 'keep', difficulty: 2,
    title: 'Mudar a cor de uma nota',
    goal: 'Dá outra cor a uma nota para a distinguir.',
    steps: [
      { instruction: 'Clica na **paleta de cores** da nota Medicamentos.', hint: 'O ícone de paleta no fundo da nota.', target: 'color:n1', action: 'click', success: 'Apareceram as cores.' },
      { instruction: 'Escolhe a cor **verde** (a terceira bolinha).', hint: 'Clica na bolinha verde.', target: 'setcolor:2', action: 'click', success: 'A nota mudou de cor!' },
    ],
  },
  {
    id: 'kp-6', app: 'keep', difficulty: 2,
    title: 'Arquivar uma nota',
    goal: 'Arruma uma nota que já não precisas de ver todos os dias.',
    steps: [
      { instruction: 'Procura a nota: escreve **aniversários** na pesquisa.', hint: 'A caixa de pesquisa no topo.', target: 'search', action: 'type', expectText: 'aniversarios', success: 'Nota encontrada.' },
      { instruction: 'Clica no botão **Arquivar** da nota.', hint: 'O ícone de caixa/arquivo no fundo da nota.', target: 'archive:n2', action: 'click', success: 'Nota arquivada!' },
    ],
  },
  {
    id: 'kp-7', app: 'keep', difficulty: 2,
    title: 'Apagar uma nota',
    goal: 'Apaga uma nota que já não serve.',
    steps: [
      { instruction: 'Procura: escreve **aniversários** na pesquisa.', hint: 'A caixa de pesquisa no topo.', target: 'search', action: 'type', expectText: 'aniversarios', success: 'Nota encontrada.' },
      { instruction: 'Clica no **caixote do lixo** da nota.', hint: 'O ícone vermelho de lixo no fundo da nota.', target: 'delete:n2', action: 'click', success: 'Nota apagada!' },
    ],
  },
  {
    id: 'kp-8', app: 'keep', difficulty: 2,
    title: 'Guardar uma receita',
    goal: 'Cria uma nota com uma receita.',
    steps: [
      { instruction: 'Clica em **Criar uma nota...**', hint: 'A caixa no topo.', target: 'btn:newnote', action: 'click', success: 'Nota aberta.' },
      { instruction: 'No título escreve: **Bolo de laranja**', hint: 'A primeira linha.', target: 'field:notetitle', action: 'type', expectText: 'bolo', success: 'Título escrito.' },
      { instruction: 'No texto escreve: **Ovos, farinha, açúcar e laranja**', hint: 'A caixa grande.', target: 'field:notebody', action: 'type', expectText: 'ovos', success: 'Receita escrita.' },
      { instruction: 'Clica em **Fechar**.', hint: 'O botão “Fechar”.', target: 'btn:savenote', action: 'click', success: 'Receita guardada!' },
    ],
  },
  {
    id: 'kp-9', app: 'keep', difficulty: 3,
    title: 'Nota para a consulta',
    goal: 'Cria uma nota completa com título e detalhes da consulta.',
    steps: [
      { instruction: 'Clica em **Criar uma nota...**', hint: 'A caixa no topo.', target: 'btn:newnote', action: 'click', success: 'Nota aberta.' },
      { instruction: 'No título escreve: **Consulta médica**', hint: 'A primeira linha.', target: 'field:notetitle', action: 'type', expectText: 'consulta', success: 'Título escrito.' },
      { instruction: 'No texto escreve: **Dia 7 às 10h, levar análises**', hint: 'A caixa grande.', target: 'field:notebody', action: 'type', expectText: 'dia 7', success: 'Detalhes escritos.' },
      { instruction: 'Clica em **Fechar** para guardar.', hint: 'O botão “Fechar”.', target: 'btn:savenote', action: 'click', success: 'Nota da consulta guardada!' },
    ],
  },
  {
    id: 'kp-10', app: 'keep', difficulty: 3,
    title: 'Organizar o quadro de notas',
    goal: 'Fixa, dá cor e arruma as tuas notas.',
    steps: [
      { instruction: 'Fixa a nota **Medicamentos** com o **alfinete**.', hint: 'O alfinete no canto da nota.', target: 'pin:n1', action: 'click', success: 'Nota fixada.' },
      { instruction: 'Abre a **paleta de cores** da nota Aniversários.', hint: 'O ícone de paleta no fundo dessa nota.', target: 'color:n2', action: 'click', success: 'Cores à vista.' },
      { instruction: 'Escolhe a cor **azul** (a quarta bolinha).', hint: 'Clica na bolinha azul.', target: 'setcolor:3', action: 'click', success: 'Cor mudada.' },
      { instruction: 'Agora **arquiva** a nota Aniversários.', hint: 'O ícone de arquivo no fundo da nota.', target: 'archive:n2', action: 'click', success: 'Quadro de notas organizado!' },
    ],
  },
];
