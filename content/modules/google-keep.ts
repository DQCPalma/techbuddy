import type { ModuleContent } from '../types';

export const googleKeep: ModuleContent = {
  slug: 'google-keep',
  title: 'Google Keep',
  description: 'Toma notas rápidas, cria listas de tarefas e define lembretes para não esqueceres nada.',
  logo: 'google-keep',
  color: '#FBBC04',
  lessons: [
    {
      slug: 'criar-notas',
      title: 'Criar Notas',
      description: 'Aprende a criar e organizar notas rápidas.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'O Google Keep é uma aplicação simples e prática para tomares notas rápidas. Funciona como post-its digitais que ficam guardados na nuvem.',
        },
        {
          type: 'text',
          content: 'Para criar uma nota, basta clicares em **"Criar uma nota"** e começar a escrever. Podes adicionar um título e o conteúdo da nota.',
        },
        {
          type: 'tip',
          content: 'As notas ficam guardadas automaticamente — não precisas de clicar em "Guardar"!',
        },
      ],
      quiz: [
        {
          question: 'O Google Keep guarda as notas automaticamente?',
          options: [
            'Não, tens de clicar em Guardar',
            'Sim, guarda automaticamente',
            'Só se tiveres internet',
            'Apenas depois de fechar',
          ],
          correctIndex: 1,
          explanation: 'O Google Keep guarda as notas automaticamente à medida que escreves.',
        },
      ],
    },
    {
      slug: 'listas-lembretes',
      title: 'Listas e Lembretes',
      description: 'Cria listas de tarefas e define lembretes.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: 'No Google Keep podes criar **listas de verificação** — perfeitas para listas de compras, tarefas do dia ou coisas para não esquecer.',
        },
        {
          type: 'text',
          content: 'Para criar uma lista, clica no ícone de **lista com marcas** (☑) quando crias uma nota. Cada item tem uma caixa de verificação.',
        },
        {
          type: 'tip',
          content: 'Quando completares um item, clica na caixa para o riscar. Assim sabes o que já fizeste!',
        },
      ],
      quiz: [
        {
          question: 'O que acontece quando clicas na caixa de verificação de um item?',
          options: [
            'O item é apagado',
            'O item é riscado, indicando que está feito',
            'A lista fecha',
            'Nada acontece',
          ],
          correctIndex: 1,
          explanation: 'Ao clicar na caixa, o item é riscado para indicar que já foi concluído.',
        },
      ],
    },
    {
      slug: 'cores-etiquetas',
      title: 'Cores e Etiquetas',
      description: 'Organiza as notas com cores e etiquetas.',
      estimatedTime: 5,
      sections: [
        {
          type: 'text',
          content: 'Podes dar **cores** diferentes às tuas notas para as organizar visualmente. Por exemplo: vermelho para urgente, verde para pessoal, azul para trabalho.',
        },
        {
          type: 'tip',
          content: 'As **etiquetas** funcionam como categorias. Cria etiquetas como "Receitas", "Saúde", "Casa" para encontrar notas rapidamente.',
        },
      ],
      quiz: [
        {
          question: 'Para que servem as cores nas notas do Google Keep?',
          options: [
            'Para imprimir a cores',
            'Para organizar visualmente as notas',
            'Para partilhar com amigos',
            'São obrigatórias',
          ],
          correctIndex: 1,
          explanation: 'As cores ajudam a organizar visualmente as notas por categorias ou prioridades.',
        },
      ],
    },
  ],
};
