import type { ModuleContent } from '../types';

export const windows11: ModuleContent = {
  slug: 'windows-11',
  title: 'Windows 11',
  description: 'Aprende a navegar no Windows 11: explorador de ficheiros, atalhos do teclado e configurações essenciais.',
  logo: 'windows-11',
  color: '#0078D4',
  lessons: [
    {
      slug: 'ambiente-trabalho',
      title: 'O Ambiente de Trabalho',
      description: 'Conhece o ecrã principal do Windows 11 e os seus elementos.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'O ambiente de trabalho (ou "desktop") é o primeiro ecrã que vês quando o computador liga. É como a tua secretária digital — é daqui que acedes a tudo!',
        },
        {
          type: 'text',
          content: 'Na parte de baixo, tens a **Barra de Tarefas**. Aqui aparecem os ícones das aplicações que usas mais, o relógio, e o botão **Iniciar** (o ícone do Windows no centro).',
        },
        {
          type: 'tip',
          content: 'O botão Iniciar é o teu ponto de partida. Clica nele sempre que quiseres abrir uma aplicação ou procurar algo no computador.',
        },
        {
          type: 'text',
          content: 'No ambiente de trabalho podes ter **atalhos** — ícones que te levam diretamente a programas ou ficheiros que usas frequentemente.',
        },
      ],
      quiz: [
        {
          question: 'O que é o "ambiente de trabalho" do Windows?',
          options: [
            'Uma aplicação de escritório',
            'O ecrã principal que aparece quando o computador liga',
            'Um jogo do Windows',
            'O navegador de internet',
          ],
          correctIndex: 1,
          explanation: 'O ambiente de trabalho (desktop) é o ecrã principal do Windows — a tua secretária digital.',
        },
        {
          question: 'Onde fica o botão Iniciar no Windows 11?',
          options: [
            'No canto superior direito',
            'No centro da barra de tarefas',
            'No canto inferior esquerdo',
            'Não existe no Windows 11',
          ],
          correctIndex: 1,
          explanation: 'No Windows 11, o botão Iniciar está no centro da barra de tarefas, na parte inferior do ecrã.',
        },
        {
          question: 'Para que serve o Explorador de Ficheiros?',
          options: [
            'Para navegar na internet',
            'Para enviar emails',
            'Para ver e organizar ficheiros e pastas',
            'Para editar fotografias',
          ],
          correctIndex: 2,
          explanation: 'O Explorador de Ficheiros é a ferramenta para veres, organizares e gerires os teus documentos e pastas.',
        },
      ],
    },
    {
      slug: 'ficheiros-pastas',
      title: 'Ficheiros e Pastas',
      description: 'Aprende a criar, mover e organizar ficheiros e pastas.',
      estimatedTime: 10,
      sections: [
        {
          type: 'text',
          content: 'No computador, toda a informação está guardada em **ficheiros**. Um ficheiro pode ser um documento de texto, uma fotografia, uma música, ou qualquer outro tipo de conteúdo.',
        },
        {
          type: 'text',
          content: 'As **pastas** são como gavetas onde guardas os teus ficheiros organizados. Podes criar pastas dentro de pastas para manter tudo arrumado.',
        },
        {
          type: 'tip',
          content: 'Uma boa prática é criar uma pasta para cada tipo de conteúdo: "Documentos", "Fotografias", "Músicas", etc.',
        },
        {
          type: 'text',
          content: 'Para **criar uma nova pasta**: clica com o botão direito do rato num espaço vazio → escolhe "Novo" → "Pasta". Depois dá-lhe um nome.',
        },
        {
          type: 'text',
          content: 'Para **mover um ficheiro**: clica nele, mantém o botão do rato premido, e arrasta-o para a pasta de destino.',
        },
      ],
      quiz: [
        {
          question: 'O que é uma pasta no computador?',
          options: [
            'Um tipo de ficheiro de texto',
            'Um local para organizar e guardar ficheiros',
            'Uma aplicação do Windows',
            'Um dispositivo externo',
          ],
          correctIndex: 1,
          explanation: 'Uma pasta é como uma gaveta digital onde guardas e organizas os teus ficheiros.',
        },
        {
          question: 'Como se cria uma nova pasta?',
          options: [
            'Clica duas vezes no ambiente de trabalho',
            'Clica com o botão direito → Novo → Pasta',
            'Pressiona a tecla Delete',
            'Abre o navegador de internet',
          ],
          correctIndex: 1,
          explanation: 'Para criar uma nova pasta, clica com o botão direito num espaço vazio e escolhe "Novo" → "Pasta".',
        },
        {
          question: 'Como se move um ficheiro para outra pasta?',
          options: [
            'Clica duas vezes no ficheiro',
            'Arrasta o ficheiro para a pasta de destino',
            'Pressiona a tecla Escape',
            'Desliga o computador',
          ],
          correctIndex: 1,
          explanation: 'Para mover um ficheiro, clica nele e arrasta-o para a pasta onde o queres guardar.',
        },
      ],
    },
    {
      slug: 'atalhos-teclado',
      title: 'Atalhos de Teclado Essenciais',
      description: 'Descobre os atalhos que te poupam tempo no dia a dia.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: 'Os atalhos de teclado são combinações de teclas que fazem ações rápidas sem precisares do rato. São muito úteis e poupam-te muito tempo!',
        },
        {
          type: 'text',
          content: '**Ctrl + C** → Copiar (copia o que tens selecionado)\n**Ctrl + V** → Colar (cola o que copiaste)\n**Ctrl + Z** → Desfazer (anula a última ação)\n**Ctrl + A** → Selecionar tudo',
        },
        {
          type: 'tip',
          content: 'O atalho Ctrl + Z é o teu melhor amigo! Se fizeste algo errado, usa-o para voltar atrás.',
        },
        {
          type: 'text',
          content: '**Alt + Tab** → Alterna entre janelas abertas\n**Windows + D** → Mostra o ambiente de trabalho\n**Ctrl + P** → Imprimir\n**Ctrl + S** → Guardar',
        },
      ],
      quiz: [
        {
          question: 'Qual é o atalho para copiar texto?',
          options: ['Ctrl + V', 'Ctrl + C', 'Ctrl + Z', 'Ctrl + A'],
          correctIndex: 1,
          explanation: 'Ctrl + C serve para copiar. Pensa no C de "Copiar"!',
        },
        {
          question: 'O que faz o atalho Ctrl + Z?',
          options: ['Cola texto', 'Fecha a janela', 'Desfaz a última ação', 'Guarda o documento'],
          correctIndex: 2,
          explanation: 'Ctrl + Z desfaz a última ação — é como um botão de "voltar atrás".',
        },
        {
          question: 'Qual atalho usas para guardar um documento?',
          options: ['Ctrl + P', 'Ctrl + S', 'Ctrl + D', 'Ctrl + G'],
          correctIndex: 1,
          explanation: 'Ctrl + S guarda o documento. Pensa no S de "Save" (guardar em inglês).',
        },
      ],
    },
  ],
};
