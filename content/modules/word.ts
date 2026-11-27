import type { ModuleContent } from '../types';

export const word: ModuleContent = {
  slug: 'word',
  title: 'Microsoft Word',
  description: 'Cria e formata documentos de texto, insere imagens e aprende a guardar e imprimir.',
  logo: 'word',
  color: '#2B579A',
  lessons: [
    {
      slug: 'criar-documento',
      title: 'Criar um Documento',
      description: 'Aprende a abrir o Word e criar o teu primeiro documento.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'O Microsoft Word é a aplicação mais usada para escrever documentos — cartas, listas, notas, e muito mais. É como uma folha de papel digital com superpoderes!',
        },
        {
          type: 'text',
          content: 'Quando abres o Word, podes escolher um **documento em branco** ou usar um **modelo** (template) já formatado.',
        },
        {
          type: 'tip',
          content: 'Guarda o teu documento frequentemente com Ctrl + S. Assim nunca perdes o teu trabalho se o computador se desligar.',
        },
      ],
      quiz: [
        {
          question: 'Para que serve o Microsoft Word?',
          options: [
            'Para navegar na internet',
            'Para criar e editar documentos de texto',
            'Para fazer cálculos',
            'Para enviar emails',
          ],
          correctIndex: 1,
          explanation: 'O Word é a aplicação principal para criar e editar documentos de texto.',
        },
        {
          question: 'Qual é o atalho para guardar um documento?',
          options: ['Ctrl + G', 'Ctrl + S', 'Ctrl + P', 'Ctrl + Q'],
          correctIndex: 1,
          explanation: 'Ctrl + S guarda o documento. Usa-o frequentemente para não perderes trabalho!',
        },
      ],
    },
    {
      slug: 'formatar-texto',
      title: 'Formatar Texto',
      description: 'Aprende a usar negrito, itálico, tamanhos e cores.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'Formatar texto significa alterar o aspeto visual das palavras — torná-las maiores, a negrito, coloridas ou sublinhadas.',
        },
        {
          type: 'text',
          content: '**Negrito** (Ctrl + B): destaca palavras importantes\n**Itálico** (Ctrl + I): usado para títulos de livros ou ênfase\n**Sublinhado** (Ctrl + U): para realçar informação',
        },
        {
          type: 'tip',
          content: 'Primeiro seleciona o texto (clica e arrasta), depois aplica a formatação. A ordem importa!',
        },
      ],
      quiz: [
        {
          question: 'Qual é o atalho para negrito?',
          options: ['Ctrl + N', 'Ctrl + B', 'Ctrl + G', 'Ctrl + F'],
          correctIndex: 1,
          explanation: 'Ctrl + B coloca o texto a negrito (B de "Bold" em inglês).',
        },
        {
          question: 'O que deves fazer antes de formatar texto?',
          options: ['Guardar o documento', 'Selecionar o texto que queres formatar', 'Fechar o Word', 'Imprimir'],
          correctIndex: 1,
          explanation: 'Primeiro seleciona o texto, depois aplica a formatação desejada.',
        },
      ],
    },
    {
      slug: 'imprimir-documento',
      title: 'Guardar e Imprimir',
      description: 'Aprende a guardar em diferentes formatos e a imprimir.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'Depois de criar o teu documento, é importante saberes guardá-lo e imprimi-lo corretamente.',
        },
        {
          type: 'text',
          content: '**Guardar**: Ctrl + S guarda o documento no mesmo sítio.\n**Guardar Como**: permite escolher um novo nome, localização ou formato (como PDF).\n**Imprimir**: Ctrl + P abre a janela de impressão.',
        },
        {
          type: 'tip',
          content: 'Se precisas de enviar o documento por email e não queres que seja editado, guarda-o como PDF.',
        },
      ],
      quiz: [
        {
          question: 'Qual é a vantagem de guardar como PDF?',
          options: [
            'O ficheiro fica maior',
            'O documento não pode ser editado facilmente',
            'Fica mais bonito',
            'Imprime mais rápido',
          ],
          correctIndex: 1,
          explanation: 'O PDF mantém o formato e é difícil de editar, ideal para partilhar documentos finais.',
        },
        {
          question: 'O que faz "Guardar Como"?',
          options: [
            'Apaga o documento',
            'Permite escolher novo nome, local ou formato',
            'Envia por email',
            'Imprime automaticamente',
          ],
          correctIndex: 1,
          explanation: '"Guardar Como" permite escolher um novo nome, localização ou formato para o documento.',
        },
      ],
    },
  ],
};
