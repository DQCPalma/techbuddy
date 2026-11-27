import type { ModuleContent } from '../types';

export const impressora: ModuleContent = {
  slug: 'impressora',
  title: 'Impressora',
  description: 'Aprende a imprimir documentos, gerir a fila de impressão e digitalizar documentos.',
  logo: 'printer',
  color: '#6D4C8E',
  lessons: [
    {
      slug: 'imprimir-documentos',
      title: 'Imprimir Documentos',
      description: 'Aprende a imprimir documentos do computador.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'Imprimir é passar o que tens no ecrã para o papel. Podes imprimir documentos do Word, páginas da internet, fotografias e muito mais.',
        },
        {
          type: 'text',
          content: 'Na maioria das aplicações, usas o atalho **Ctrl + P** para abrir a janela de impressão. Lá podes escolher a impressora, o número de cópias e outras opções.',
        },
        {
          type: 'tip',
          content: 'Verifica se a impressora está ligada e tem papel e tinta antes de mandares imprimir!',
        },
      ],
      quiz: [
        {
          question: 'Qual é o atalho universal para imprimir?',
          options: ['Ctrl + I', 'Ctrl + P', 'Ctrl + S', 'Alt + P'],
          correctIndex: 1,
          explanation: 'Ctrl + P é o atalho universal para abrir a janela de impressão em quase todas as aplicações.',
        },
      ],
    },
    {
      slug: 'fila-impressao',
      title: 'Fila de Impressão',
      description: 'Gere documentos na fila e resolve problemas.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'A **fila de impressão** é a lista de documentos que estão à espera de ser impressos. Podes ver o estado, cancelar ou pausar impressões.',
        },
        {
          type: 'text',
          content: 'Para aceder à fila: clica no ícone da impressora na barra de tarefas (junto ao relógio), ou vai a **Definições → Impressoras**.',
        },
        {
          type: 'tip',
          content: 'Se a impressão bloqueou, tenta cancelar todos os documentos na fila e mandar imprimir de novo.',
        },
      ],
      quiz: [
        {
          question: 'O que fazer se a impressão bloqueou?',
          options: [
            'Desligar o computador',
            'Cancelar os documentos na fila e tentar de novo',
            'Comprar uma impressora nova',
            'Esperar uma hora',
          ],
          correctIndex: 1,
          explanation: 'Cancela os documentos bloqueados na fila e tenta imprimir novamente.',
        },
      ],
    },
    {
      slug: 'digitalizar',
      title: 'Digitalizar Documentos',
      description: 'Aprende a transformar documentos em papel em ficheiros digitais.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: '**Digitalizar** (ou "scanear") é o contrário de imprimir: transformas um documento em papel num ficheiro digital no computador.',
        },
        {
          type: 'text',
          content: 'A maioria das impressoras modernas tem função de scanner. Colocas o documento no vidro do scanner, fechas a tampa e usas o software da impressora para digitalizar.',
        },
        {
          type: 'tip',
          content: 'Guarda os documentos digitalizados como PDF — é o formato mais universal e profissional.',
        },
      ],
      quiz: [
        {
          question: 'O que é digitalizar?',
          options: [
            'Imprimir em grande formato',
            'Transformar um documento em papel num ficheiro digital',
            'Enviar por email',
            'Apagar ficheiros',
          ],
          correctIndex: 1,
          explanation: 'Digitalizar é converter um documento físico (papel) num ficheiro digital no computador.',
        },
      ],
    },
  ],
};
