import type { SimHelpLink, SimScenario } from '../types';

const KEEP_HELP: SimHelpLink = {
  kind: 'article', label: 'Criar, editar e organizar notas no Google Keep', url: 'https://support.google.com/keep/answer/2888240?hl=pt',
};
const REMINDER_HELP: SimHelpLink = {
  kind: 'article', label: 'Configurar lembretes para as notas', url: 'https://support.google.com/keep/answer/3187168?hl=pt',
};

// GOOGLE KEEP — 10 cenários reais de notas e lembretes.
export const keep: SimScenario[] = [
  {
    id: 'kp-1', app: 'keep', difficulty: 1,
    title: 'Criar uma nota',
    goal: 'Cria uma nota nova com título e texto.',
    help: [KEEP_HELP],
    steps: [
      { instruction: 'Clica em **Tirar uma nota…**', hint: 'A caixa comprida no topo que diz «Tirar uma nota».', target: 'btn:newnote', action: 'click', success: 'Nota aberta.' },
      { instruction: 'No **título**, escreve: **Compras**', hint: 'A primeira linha da nota.', target: 'field:notetitle', action: 'type', expectText: 'compras', success: 'Título escrito.' },
      { instruction: 'No texto, escreve: **Leite e pão**', hint: 'A caixa grande por baixo do título.', target: 'field:notebody', action: 'type', expectText: 'leite e pao', success: 'Texto escrito.' },
      { instruction: 'Clica em **Concluído** para guardar a nota.', hint: 'O botão «Concluído» no canto da nota.', target: 'btn:savenote', action: 'click', success: 'Nota guardada!' },
    ],
  },
  {
    id: 'kp-2', app: 'keep', difficulty: 1,
    title: 'Definir um lembrete',
    goal: 'Recebe um lembrete amanhã de manhã para ligar à médica.',
    help: [REMINDER_HELP],
    steps: [
      { instruction: 'Clica em **Tirar uma nota…**', hint: 'A caixa comprida no topo.', target: 'btn:newnote', action: 'click', success: 'Nota aberta.' },
      { instruction: 'Escreve o lembrete: **Ligar à médica amanhã**', hint: 'A caixa grande de texto.', target: 'field:notebody', action: 'type', expectText: 'ligar a medica amanha', success: 'Texto da nota escrito.' },
      { instruction: 'Clica em **Lembrar-me**.', hint: 'É o sino no fundo da nota.', target: 'btn:remind', action: 'click', success: 'Já podes escolher a hora do lembrete.' },
      { instruction: 'Escolhe **Amanhã**.', hint: 'A opção mostra a hora, 08:00, ao lado.', target: 'menu:reminder-tomorrow', action: 'click', success: 'Lembrete definido para amanhã.' },
      { instruction: 'Clica em **Concluído**.', hint: 'O botão está no canto direito da nota.', target: 'btn:savenote', action: 'click', success: 'Nota e lembrete guardados.' },
    ],
  },
  {
    id: 'kp-3', app: 'keep', difficulty: 1,
    title: 'Procurar uma nota',
    goal: 'Encontra depressa uma nota usando a pesquisa.',
    help: [KEEP_HELP],
    steps: [
      { instruction: 'Na barra de **Pesquisar**, escreve: **medicamentos**', hint: 'A caixa de pesquisa no topo.', target: 'search', action: 'type', expectText: 'medicamentos', success: 'A nota apareceu.' },
      { instruction: 'Clica na nota **Medicamentos** para a abrir.', hint: 'A nota que ficou à vista.', target: 'note:n1', action: 'click', success: 'Encontraste a nota!' },
    ],
  },
  {
    id: 'kp-4', app: 'keep', difficulty: 2,
    title: 'Afixar notas importantes',
    goal: 'Põe as notas importantes no topo com o alfinete.',
    help: [KEEP_HELP],
    steps: [
      { instruction: 'Afixa a nota **Medicamentos** clicando no **alfinete**.', hint: 'O ícone de alfinete no canto da nota.', target: 'pin:n1', action: 'click', success: 'Nota fixada no topo.' },
      { instruction: 'Afixa também a nota **Aniversários**.', hint: 'O alfinete no canto da outra nota.', target: 'pin:n2', action: 'click', success: 'As duas notas ficaram no topo!' },
    ],
  },
  {
    id: 'kp-5', app: 'keep', difficulty: 2,
    title: 'Mudar a cor de uma nota',
    goal: 'Dá outra cor a uma nota para a distinguir.',
    help: [KEEP_HELP],
    steps: [
      { instruction: 'Clica na **paleta de cores** da nota Medicamentos.', hint: 'O ícone de paleta no fundo da nota.', target: 'color:n1', action: 'click', success: 'Apareceram as cores.' },
      { instruction: 'Escolhe a cor **verde** (a terceira bolinha).', hint: 'Clica na bolinha verde.', target: 'setcolor:2', action: 'click', success: 'A nota mudou de cor!' },
    ],
  },
  {
    id: 'kp-6', app: 'keep', difficulty: 2,
    title: 'Arquivar uma nota',
    goal: 'Arruma uma nota que já não precisas de ver todos os dias.',
    help: [KEEP_HELP],
    steps: [
      { instruction: 'Procura a nota: escreve **aniversários** na pesquisa.', hint: 'A caixa de pesquisa no topo.', target: 'search', action: 'type', expectText: 'aniversarios', success: 'Nota encontrada.' },
      { instruction: 'Clica no botão **Arquivar** da nota.', hint: 'O ícone de caixa/arquivo no fundo da nota.', target: 'archive:n2', action: 'click', success: 'Nota arquivada!' },
    ],
  },
  {
    id: 'kp-7', app: 'keep', difficulty: 2,
    title: 'Apagar uma nota',
    goal: 'Apaga uma nota que já não serve.',
    help: [KEEP_HELP],
    steps: [
      { instruction: 'Procura: escreve **aniversários** na pesquisa.', hint: 'A caixa de pesquisa no topo.', target: 'search', action: 'type', expectText: 'aniversarios', success: 'Nota encontrada.' },
      { instruction: 'Clica em **Mais** na nota «Aniversários».', hint: 'São os três pontos no fundo da nota.', target: 'more:n2', action: 'click', success: 'Abriu o menu da nota.' },
      { instruction: 'Clica em **Eliminar nota**.', hint: 'A opção com o caixote do lixo está no menu.', target: 'delete:n2', action: 'click', success: 'Nota eliminada.' },
    ],
  },
  {
    id: 'kp-8', app: 'keep', difficulty: 2,
    title: 'Guardar uma receita',
    goal: 'Cria uma nota com uma receita.',
    help: [KEEP_HELP],
    steps: [
      { instruction: 'Clica em **Tirar uma nota…**', hint: 'A caixa no topo.', target: 'btn:newnote', action: 'click', success: 'Nota aberta.' },
      { instruction: 'No título escreve: **Bolo de laranja**', hint: 'A primeira linha.', target: 'field:notetitle', action: 'type', expectText: 'bolo', success: 'Título escrito.' },
      { instruction: 'No texto escreve: **Ovos, farinha, açúcar e laranja**', hint: 'A caixa grande.', target: 'field:notebody', action: 'type', expectText: 'ovos', success: 'Receita escrita.' },
      { instruction: 'Clica em **Concluído**.', hint: 'O botão «Concluído».', target: 'btn:savenote', action: 'click', success: 'Receita guardada!' },
    ],
  },
  {
    id: 'kp-9', app: 'keep', difficulty: 3,
    title: 'Nota para a consulta',
    goal: 'Cria uma nota completa com título e detalhes da consulta.',
    help: [KEEP_HELP],
    steps: [
      { instruction: 'Clica em **Tirar uma nota…**', hint: 'A caixa no topo.', target: 'btn:newnote', action: 'click', success: 'Nota aberta.' },
      { instruction: 'No título escreve: **Consulta médica**', hint: 'A primeira linha.', target: 'field:notetitle', action: 'type', expectText: 'consulta', success: 'Título escrito.' },
      { instruction: 'No texto escreve: **Dia 7 às 10h, levar análises**', hint: 'A caixa grande.', target: 'field:notebody', action: 'type', expectText: 'dia 7', success: 'Detalhes escritos.' },
      { instruction: 'Clica em **Concluído** para guardar.', hint: 'O botão «Concluído».', target: 'btn:savenote', action: 'click', success: 'Nota da consulta guardada!' },
    ],
  },
  {
    id: 'kp-10', app: 'keep', difficulty: 3,
    title: 'Organizar o quadro de notas',
    goal: 'Fixa, dá cor e arruma as tuas notas.',
    help: [KEEP_HELP],
    steps: [
      { instruction: 'Fixa a nota **Medicamentos** com o **alfinete**.', hint: 'O alfinete no canto da nota.', target: 'pin:n1', action: 'click', success: 'Nota fixada.' },
      { instruction: 'Abre a **paleta de cores** da nota Aniversários.', hint: 'O ícone de paleta no fundo dessa nota.', target: 'color:n2', action: 'click', success: 'Cores à vista.' },
      { instruction: 'Escolhe a cor **azul** (a quarta bolinha).', hint: 'Clica na bolinha azul.', target: 'setcolor:3', action: 'click', success: 'Cor mudada.' },
      { instruction: 'Agora **arquiva** a nota Aniversários.', hint: 'O ícone de arquivo no fundo da nota.', target: 'archive:n2', action: 'click', success: 'Quadro de notas organizado!' },
    ],
  },
  {
    id: 'kp-11', app: 'keep', difficulty: 3,
    title: 'Criar nota médica com lembrete e organizar quadro',
    goal: 'Cria uma nota completa com título, texto e lembrete para amanhã, e afixa os Medicamentos.',
    help: [KEEP_HELP, REMINDER_HELP],
    steps: [
      { instruction: 'Clica em **Tirar uma nota…**', hint: 'Caixa comprida no topo.', target: 'btn:newnote', action: 'click', success: 'Nota aberta.' },
      { instruction: 'No **título**, escreve: **Análises clínicas**', hint: 'Primeira linha da nota.', target: 'field:notetitle', action: 'type', expectText: 'analises', success: 'Título escrito.' },
      { instruction: 'No texto, escreve: **Ir em jejum às 8h30**', hint: 'Caixa grande por baixo do título.', target: 'field:notebody', action: 'type', expectText: 'jejum', success: 'Texto escrito.' },
      { instruction: 'Clica em **Lembrar-me** (ícone do sino).', hint: 'No fundo da nota.', target: 'btn:remind', action: 'click', success: 'Opções de lembrete abertas.' },
      { instruction: 'Escolhe **Amanhã**.', hint: 'Amanhã 08:00.', target: 'menu:reminder-tomorrow', action: 'click', success: 'Lembrete definido.' },
      { instruction: 'Clica em **Concluído**.', hint: 'Canto inferior direito da nota.', target: 'btn:savenote', action: 'click', success: 'Nota guardada.' },
      { instruction: 'Afixa também a nota **Medicamentos** clicando no **alfinete**.', hint: 'No canto superior direito da nota Medicamentos.', target: 'pin:n1', action: 'click', success: 'Saúde organizada ao detalhe!' },
    ],
  },
  {
    id: 'kp-12', app: 'keep', difficulty: 3,
    title: 'Reorganizar cores e limpar nota antiga',
    goal: 'Muda a cor da nota Medicamentos para azul, afixa-a e elimina a nota Aniversários pelo menu.',
    help: [KEEP_HELP],
    steps: [
      { instruction: 'Abre a **paleta de cores** da nota **Medicamentos**.', hint: 'Ícone de paleta no fundo da nota.', target: 'color:n1', action: 'click', success: 'Paleta aberta.' },
      { instruction: 'Escolhe **Azul** (a 4.ª bolinha).', hint: 'Bolinha azul.', target: 'setcolor:3', action: 'click', success: 'Cor aplicada.' },
      { instruction: 'Afixa a nota **Medicamentos** no topo.', hint: 'Ícone do alfinete.', target: 'pin:n1', action: 'click', success: 'Afixada.' },
      { instruction: 'Na nota **Aniversários**, clica em **Mais** (três pontos).', hint: 'No fundo da nota Aniversários.', target: 'more:n2', action: 'click', success: 'Menu aberto.' },
      { instruction: 'Clica em **Eliminar nota**.', hint: 'Com o caixote do lixo.', target: 'delete:n2', action: 'click', success: 'Quadro reorganizado e limpo!' },
    ],
  },
  {
    id: 'kp-13', app: 'keep', difficulty: 3,
    title: 'Pesquisar, destacar e arquivar',
    goal: 'Pesquisa por "medicamentos", muda a cor da nota para verde e arquiva-a.',
    help: [KEEP_HELP],
    steps: [
      { instruction: 'Na pesquisa, escreve: **medicamentos**', hint: 'Barra de pesquisa no topo.', target: 'search', action: 'type', expectText: 'medicamentos', success: 'Nota filtrada.' },
      { instruction: 'Abre a **paleta de cores** da nota **Medicamentos**.', hint: 'Ícone de paleta.', target: 'color:n1', action: 'click', success: 'Cores abertas.' },
      { instruction: 'Escolhe **Verde** (3.ª bolinha).', hint: 'Bolinha verde.', target: 'setcolor:2', action: 'click', success: 'Cor mudada.' },
      { instruction: 'Clica em **Arquivar** nessa nota.', hint: 'Ícone de arquivo no fundo da nota.', target: 'archive:n1', action: 'click', success: 'Nota destacada e arquivada!' },
    ],
  },
  {
    id: 'kp-14', app: 'keep', difficulty: 3,
    title: 'Lista de viagem com lembrete',
    goal: 'Cria uma nota de viagem com título, lista de itens e lembrete para amanhã de manhã.',
    help: [KEEP_HELP, REMINDER_HELP],
    steps: [
      { instruction: 'Clica em **Tirar uma nota…**', hint: 'Caixa no topo.', target: 'btn:newnote', action: 'click', success: 'Aberta.' },
      { instruction: 'No título escreve: **Mala de viagem**', hint: 'Primeira linha.', target: 'field:notetitle', action: 'type', expectText: 'mala', success: 'Título escrito.' },
      { instruction: 'No texto escreve: **Cartão de cidadão, carregador e medicamentos**', hint: 'Caixa grande.', target: 'field:notebody', action: 'type', expectText: 'carregador', success: 'Lista escrita.' },
      { instruction: 'Clica em **Lembrar-me**.', hint: 'Ícone do sino.', target: 'btn:remind', action: 'click', success: 'Menu aberto.' },
      { instruction: 'Escolhe **Amanhã**.', hint: 'Amanhã 08:00.', target: 'menu:reminder-tomorrow', action: 'click', success: 'Lembrete marcado.' },
      { instruction: 'Clica em **Concluído**.', hint: 'Guarda a nota.', target: 'btn:savenote', action: 'click', success: 'Pronto para viajar sem esquecimentos!' },
    ],
  },
  {
    id: 'kp-15', app: 'keep', difficulty: 3,
    title: 'Limpeza total do quadro de notas',
    goal: 'Arquiva uma nota, elimina outra pelo menu Mais e cria uma nota limpa para amanhã.',
    help: [KEEP_HELP, REMINDER_HELP],
    steps: [
      { instruction: 'Arquiva a nota **Medicamentos**.', hint: 'Ícone de arquivo no fundo da nota.', target: 'archive:n1', action: 'click', success: 'Arquivada.' },
      { instruction: 'Na nota **Aniversários**, abre **Mais** (⋮).', hint: 'Três pontos no fundo da nota.', target: 'more:n2', action: 'click', success: 'Menu aberto.' },
      { instruction: 'Clica em **Eliminar nota**.', hint: 'Caixote do lixo.', target: 'delete:n2', action: 'click', success: 'Eliminada.' },
      { instruction: 'Clica em **Tirar uma nota…**', hint: 'Caixa no topo.', target: 'btn:newnote', action: 'click', success: 'Nova nota aberta.' },
      { instruction: 'No título escreve: **Plano de amanhã**', hint: 'Primeira linha.', target: 'field:notetitle', action: 'type', expectText: 'plano', success: 'Título escrito.' },
      { instruction: 'No texto escreve: **Caminhada no parque às 9h**', hint: 'Caixa grande.', target: 'field:notebody', action: 'type', expectText: 'caminhada', success: 'Texto escrito.' },
      { instruction: 'Clica em **Concluído**.', hint: 'Guarda a nota.', target: 'btn:savenote', action: 'click', success: 'Quadro renovado do zero!' },
    ],
  },
];
