import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // ===== MODULES =====
  const modules = [
    {
      slug: 'windows-11',
      title: 'Windows 11',
      description: 'Aprende a navegar no Windows 11: explorador de ficheiros, atalhos do teclado e configurações essenciais.',
      icon: '🪟',
      color: '#0078D4',
      sortOrder: 1,
    },
    {
      slug: 'google-chrome',
      title: 'Google Chrome',
      description: 'Domina o navegador mais usado: pesquisar, guardar favoritos, gerir separadores e imprimir páginas.',
      icon: '🌐',
      color: '#4285F4',
      sortOrder: 2,
    },
    {
      slug: 'outlook',
      title: 'Microsoft Outlook',
      description: 'Envia e organiza emails, cria pastas, usa o calendário e gere os teus contactos.',
      icon: '📧',
      color: '#0072C6',
      sortOrder: 3,
    },
    {
      slug: 'word',
      title: 'Microsoft Word',
      description: 'Cria e formata documentos de texto, insere imagens e aprende a guardar e imprimir.',
      icon: '📝',
      color: '#2B579A',
      sortOrder: 4,
    },
    {
      slug: 'excel',
      title: 'Microsoft Excel',
      description: 'Trabalha com folhas de cálculo: cria tabelas, usa fórmulas simples e organiza dados.',
      icon: '📊',
      color: '#217346',
      sortOrder: 5,
    },
    {
      slug: 'google-keep',
      title: 'Google Keep',
      description: 'Toma notas rápidas, cria listas de tarefas e define lembretes para não esqueceres nada.',
      icon: '📌',
      color: '#FBBC04',
      sortOrder: 6,
    },
    {
      slug: 'impressora',
      title: 'Impressora',
      description: 'Aprende a imprimir documentos, gerir a fila de impressão e digitalizar documentos.',
      icon: '🖨️',
      color: '#6D4C8E',
      sortOrder: 7,
    },
    {
      slug: 'facebook',
      title: 'Facebook',
      description: 'Navega no feed, publica conteúdo, envia mensagens e participa em grupos.',
      icon: '👥',
      color: '#1877F2',
      sortOrder: 8,
    },
    {
      slug: 'instagram',
      title: 'Instagram',
      description: 'Vê stories, segue contas interessantes, publica fotos e envia mensagens diretas.',
      icon: '📸',
      color: '#E4405F',
      sortOrder: 9,
    },
    {
      slug: 'microsoft-store',
      title: 'Microsoft Store',
      description: 'Instala aplicações com segurança, atualiza programas e descobre apps úteis.',
      icon: '🛍️',
      color: '#00BCF2',
      sortOrder: 10,
    },
    {
      slug: 'spotify',
      title: 'Spotify',
      description: 'Ouve as tuas músicas favoritas, cria playlists personalizadas e descobre novos artistas.',
      icon: '🎵',
      color: '#1DB954',
      sortOrder: 11,
    },
    {
      slug: 'ferramentas-ia',
      title: 'Ferramentas de IA',
      description: 'Usa o ChatGPT, Gemini e Abacus AI para fazer perguntas, obter ajuda e aprender coisas novas.',
      icon: '🤖',
      color: '#8B5CF6',
      sortOrder: 12,
    },
    {
      slug: 'seguranca-online',
      title: 'Segurança Online',
      description: 'Protege-te na internet: banca online segura, passwords fortes e como reconhecer fraudes.',
      icon: '🔒',
      color: '#DC2626',
      sortOrder: 13,
    },
  ];

  for (const mod of modules) {
    await prisma.module.upsert({
      where: { slug: mod.slug },
      update: mod,
      create: mod,
    });
  }

  // ===== LESSONS =====
  const allModules = await prisma.module.findMany({ orderBy: { sortOrder: 'asc' } });
  const moduleMap: Record<string, string> = {};
  for (const m of allModules) {
    moduleMap[m.slug] = m.id;
  }

  const lessons: Array<{
    moduleSlug: string;
    slug: string;
    title: string;
    description: string;
    estimatedTime: number;
    sortOrder: number;
    content: any;
    simulation: any;
    quizQuestions: any;
  }> = [];

  // ----- WINDOWS 11 -----
  lessons.push({
    moduleSlug: 'windows-11',
    slug: 'ambiente-trabalho',
    title: 'O Ambiente de Trabalho',
    description: 'Conhece o ecrã principal do Windows 11 e os seus elementos.',
    estimatedTime: 8,
    sortOrder: 1,
    content: {
      sections: [
        { type: 'text', content: 'O ambiente de trabalho (ou "desktop") é o primeiro ecrã que vês quando o computador liga. É como a tua secretária digital — é daqui que acedes a tudo!' },
        { type: 'text', content: 'Na parte de baixo, tens a **Barra de Tarefas**. Aqui aparecem os ícones das aplicações que usas mais, o relógio, e o botão **Iniciar** (o ícone do Windows no centro).' },
        { type: 'tip', content: 'O botão Iniciar é o teu ponto de partida. Clica nele sempre que quiseres abrir uma aplicação ou procurar algo no computador.' },
        { type: 'text', content: 'No ambiente de trabalho podes ter **atalhos** — ícones que te levam diretamente a programas ou ficheiros que usas frequentemente.' },
      ],
    },
    simulation: {
      title: 'Explora o Ambiente de Trabalho',
      description: 'Vamos simular o ambiente de trabalho do Windows 11. Segue os passos!',
      steps: [
        { id: 1, instruction: 'Clica no botão **Iniciar** (ícone do Windows) na barra de tarefas.', targetId: 'start-button', highlightArea: { x: 48, y: 92, width: 8, height: 6 }, feedback: 'Muito bem! O menu Iniciar abriu. É daqui que acedes a todas as aplicações.' },
        { id: 2, instruction: 'Agora clica na **barra de pesquisa** para procurar uma aplicação.', targetId: 'search-bar', highlightArea: { x: 30, y: 10, width: 40, height: 8 }, feedback: 'Excelente! Podes escrever o nome de qualquer aplicação para a encontrar rapidamente.' },
        { id: 3, instruction: 'Clica no ícone do **Explorador de Ficheiros** na barra de tarefas.', targetId: 'file-explorer', highlightArea: { x: 55, y: 92, width: 6, height: 6 }, feedback: 'Perfeito! O Explorador de Ficheiros serve para veres e organizares os teus documentos e pastas.' },
      ],
    },
    quizQuestions: [
      { question: 'O que é o "ambiente de trabalho" do Windows?', options: ['Uma aplicação de escritório', 'O ecrã principal que aparece quando o computador liga', 'Um jogo do Windows', 'O navegador de internet'], correctIndex: 1, explanation: 'O ambiente de trabalho (desktop) é o ecrã principal do Windows — a tua secretária digital.' },
      { question: 'Onde fica o botão Iniciar no Windows 11?', options: ['No canto superior direito', 'No centro da barra de tarefas', 'No canto inferior esquerdo', 'Não existe no Windows 11'], correctIndex: 1, explanation: 'No Windows 11, o botão Iniciar está no centro da barra de tarefas, na parte inferior do ecrã.' },
      { question: 'Para que serve o Explorador de Ficheiros?', options: ['Para navegar na internet', 'Para enviar emails', 'Para ver e organizar ficheiros e pastas', 'Para editar fotografias'], correctIndex: 2, explanation: 'O Explorador de Ficheiros é a ferramenta para veres, organizares e gerires os teus documentos e pastas.' },
    ],
  });

  lessons.push({
    moduleSlug: 'windows-11',
    slug: 'ficheiros-pastas',
    title: 'Ficheiros e Pastas',
    description: 'Aprende a criar, mover e organizar ficheiros e pastas.',
    estimatedTime: 10,
    sortOrder: 2,
    content: {
      sections: [
        { type: 'text', content: 'No computador, toda a informação está guardada em **ficheiros**. Um ficheiro pode ser um documento de texto, uma fotografia, uma música, ou qualquer outro tipo de conteúdo.' },
        { type: 'text', content: 'As **pastas** são como gavetas onde guardas os teus ficheiros organizados. Podes criar pastas dentro de pastas para manter tudo arrumado.' },
        { type: 'tip', content: 'Uma boa prática é criar uma pasta para cada tipo de conteúdo: "Documentos", "Fotografias", "Músicas", etc.' },
        { type: 'text', content: 'Para **criar uma nova pasta**: clica com o botão direito do rato num espaço vazio → escolhe "Novo" → "Pasta". Depois dá-lhe um nome.' },
        { type: 'text', content: 'Para **mover um ficheiro**: clica nele, mantém o botão do rato premido, e arrasta-o para a pasta de destino.' },
      ],
    },
    simulation: {
      title: 'Organiza os teus Ficheiros',
      description: 'Vamos praticar a criação de pastas e mover ficheiros.',
      steps: [
        { id: 1, instruction: 'Clica com o **botão direito** no espaço vazio para abrir o menu.', targetId: 'empty-space', highlightArea: { x: 40, y: 50, width: 20, height: 20 }, feedback: 'Boa! O menu de contexto apareceu. É aqui que encontras várias opções úteis.' },
        { id: 2, instruction: 'Clica em **"Nova Pasta"** para criar uma pasta.', targetId: 'new-folder', highlightArea: { x: 40, y: 35, width: 25, height: 6 }, feedback: 'Excelente! Criaste uma nova pasta. Agora podes dar-lhe um nome.' },
        { id: 3, instruction: 'Escreve o nome **"Documentos Importantes"** e pressiona Enter.', targetId: 'folder-name-input', highlightArea: { x: 40, y: 55, width: 20, height: 6 }, feedback: 'Perfeito! A tua pasta está criada e com nome. Agora podes guardar ficheiros lá dentro.' },
      ],
    },
    quizQuestions: [
      { question: 'O que é uma pasta no computador?', options: ['Um tipo de ficheiro de texto', 'Um local para organizar e guardar ficheiros', 'Uma aplicação do Windows', 'Um dispositivo externo'], correctIndex: 1, explanation: 'Uma pasta é como uma gaveta digital onde guardas e organizas os teus ficheiros.' },
      { question: 'Como se cria uma nova pasta?', options: ['Clica duas vezes no ambiente de trabalho', 'Clica com o botão direito → Novo → Pasta', 'Pressiona a tecla Delete', 'Abre o navegador de internet'], correctIndex: 1, explanation: 'Para criar uma nova pasta, clica com o botão direito num espaço vazio e escolhe "Novo" → "Pasta".' },
      { question: 'Como se move um ficheiro para outra pasta?', options: ['Clica duas vezes no ficheiro', 'Arrasta o ficheiro para a pasta de destino', 'Pressiona a tecla Escape', 'Desliga o computador'], correctIndex: 1, explanation: 'Para mover um ficheiro, clica nele e arrasta-o para a pasta onde o queres guardar.' },
    ],
  });

  lessons.push({
    moduleSlug: 'windows-11',
    slug: 'atalhos-teclado',
    title: 'Atalhos de Teclado Essenciais',
    description: 'Descobre os atalhos que te poupam tempo no dia a dia.',
    estimatedTime: 7,
    sortOrder: 3,
    content: {
      sections: [
        { type: 'text', content: 'Os atalhos de teclado são combinações de teclas que fazem ações rápidas sem precisares do rato. São muito úteis e poupam-te muito tempo!' },
        { type: 'text', content: '**Ctrl + C** → Copiar (copia o que tens selecionado)\n**Ctrl + V** → Colar (cola o que copiaste)\n**Ctrl + Z** → Desfazer (anula a última ação)\n**Ctrl + A** → Selecionar tudo' },
        { type: 'tip', content: 'O atalho Ctrl + Z é o teu melhor amigo! Se fizeste algo errado, usa-o para voltar atrás.' },
        { type: 'text', content: '**Alt + Tab** → Alterna entre janelas abertas\n**Windows + D** → Mostra o ambiente de trabalho\n**Ctrl + P** → Imprimir\n**Ctrl + S** → Guardar' },
      ],
    },
    simulation: {
      title: 'Pratica os Atalhos',
      description: 'Vamos praticar os atalhos de teclado mais úteis.',
      steps: [
        { id: 1, instruction: 'Seleciona o texto abaixo e pressiona **Ctrl + C** para copiar.', targetId: 'text-to-copy', highlightArea: { x: 20, y: 40, width: 60, height: 8 }, feedback: 'Muito bem! O texto foi copiado para a memória do computador.' },
        { id: 2, instruction: 'Agora clica na caixa de texto e pressiona **Ctrl + V** para colar.', targetId: 'paste-area', highlightArea: { x: 20, y: 60, width: 60, height: 8 }, feedback: 'Excelente! Copiaste e colaste texto com sucesso! É uma das ações mais usadas no computador.' },
        { id: 3, instruction: 'Pressiona **Ctrl + Z** para desfazer o que acabaste de colar.', targetId: 'undo-action', highlightArea: { x: 20, y: 60, width: 60, height: 8 }, feedback: 'Perfeito! O Ctrl + Z desfez a última ação. Lembra-te deste atalho — é muito útil!' },
      ],
    },
    quizQuestions: [
      { question: 'Qual é o atalho para copiar texto?', options: ['Ctrl + V', 'Ctrl + C', 'Ctrl + Z', 'Ctrl + A'], correctIndex: 1, explanation: 'Ctrl + C serve para copiar. Pensa no C de "Copiar"!' },
      { question: 'O que faz o atalho Ctrl + Z?', options: ['Cola texto', 'Fecha a janela', 'Desfaz a última ação', 'Guarda o documento'], correctIndex: 2, explanation: 'Ctrl + Z desfaz a última ação — é como um botão de "voltar atrás".' },
      { question: 'Qual atalho usas para guardar um documento?', options: ['Ctrl + P', 'Ctrl + S', 'Ctrl + D', 'Ctrl + G'], correctIndex: 1, explanation: 'Ctrl + S guarda o documento. Pensa no S de "Save" (guardar em inglês).' },
    ],
  });

  // ----- GOOGLE CHROME -----
  lessons.push({
    moduleSlug: 'google-chrome',
    slug: 'navegar-internet',
    title: 'Navegar na Internet',
    description: 'Aprende a usar o Chrome para pesquisar e visitar sites.',
    estimatedTime: 8,
    sortOrder: 1,
    content: {
      sections: [
        { type: 'text', content: 'O Google Chrome é o navegador de internet mais popular. É a aplicação que usas para visitar websites, pesquisar informação e aceder a serviços online.' },
        { type: 'text', content: 'Na parte de cima do Chrome, tens a **barra de endereço** (também chamada "omnibox"). Podes escrever lá o endereço de um site (como www.google.pt) ou simplesmente escrever o que queres pesquisar.' },
        { type: 'tip', content: 'Não precisas de escrever "www." — basta escreveres o nome do site (por exemplo, "google.pt") e pressionar Enter.' },
        { type: 'text', content: 'Os **separadores** (tabs) permitem-te ter vários sites abertos ao mesmo tempo. Cada separador é como uma página diferente dentro do mesmo navegador.' },
      ],
    },
    simulation: {
      title: 'Navega no Chrome',
      description: 'Vamos simular o uso do Google Chrome.',
      steps: [
        { id: 1, instruction: 'Clica na **barra de endereço** no topo do navegador.', targetId: 'address-bar', highlightArea: { x: 15, y: 5, width: 70, height: 6 }, feedback: 'Boa! A barra de endereço ficou selecionada. Agora podes escrever o que quiseres pesquisar.' },
        { id: 2, instruction: 'Escreve **"receitas portuguesas"** e pressiona Enter.', targetId: 'search-input', highlightArea: { x: 15, y: 5, width: 70, height: 6 }, feedback: 'Excelente! O Google vai mostrar-te resultados sobre receitas portuguesas.' },
        { id: 3, instruction: 'Clica no botão **"+"** para abrir um novo separador.', targetId: 'new-tab', highlightArea: { x: 30, y: 0, width: 5, height: 4 }, feedback: 'Perfeito! Abriste um novo separador. Agora podes visitar outro site sem fechar o anterior.' },
      ],
    },
    quizQuestions: [
      { question: 'Para que serve a barra de endereço do Chrome?', options: ['Para enviar emails', 'Para escrever endereços de sites ou pesquisar', 'Para guardar ficheiros', 'Para ver fotografias'], correctIndex: 1, explanation: 'A barra de endereço serve tanto para escrever endereços de sites como para fazer pesquisas no Google.' },
      { question: 'O que são separadores (tabs)?', options: ['Botões para fechar o navegador', 'Páginas diferentes abertas no mesmo navegador', 'Pastas para guardar ficheiros', 'Tipos de vírus'], correctIndex: 1, explanation: 'Os separadores permitem ter vários sites abertos ao mesmo tempo, como páginas de um livro.' },
      { question: 'Precisas de escrever "www." antes do endereço de um site?', options: ['Sim, sempre', 'Não, o Chrome adiciona automaticamente', 'Só para sites portugueses', 'Só para o Google'], correctIndex: 1, explanation: 'Não é necessário escrever "www." — o Chrome trata disso automaticamente.' },
    ],
  });

  lessons.push({
    moduleSlug: 'google-chrome',
    slug: 'favoritos',
    title: 'Guardar Favoritos',
    description: 'Aprende a guardar os teus sites preferidos.',
    estimatedTime: 6,
    sortOrder: 2,
    content: {
      sections: [
        { type: 'text', content: 'Os **favoritos** (ou bookmarks) são atalhos para os sites que visitas frequentemente. Em vez de escrever o endereço todas as vezes, podes guardar o site e aceder a ele com um clique.' },
        { type: 'text', content: 'Para guardar um site nos favoritos, clica na **estrela** (☆) que aparece do lado direito da barra de endereço.' },
        { type: 'tip', content: 'Organiza os teus favoritos em pastas! Por exemplo: "Notícias", "Receitas", "Bancos". Assim encontras tudo mais rápido.' },
      ],
    },
    simulation: {
      title: 'Guarda um Favorito',
      description: 'Vamos guardar um site nos favoritos.',
      steps: [
        { id: 1, instruction: 'Clica na **estrela** (☆) ao lado da barra de endereço.', targetId: 'bookmark-star', highlightArea: { x: 85, y: 5, width: 5, height: 5 }, feedback: 'Boa! Apareceu a janela para guardar o favorito.' },
        { id: 2, instruction: 'Escolhe a pasta **"Barra de favoritos"** e clica em **Guardar**.', targetId: 'save-bookmark', highlightArea: { x: 60, y: 25, width: 20, height: 6 }, feedback: 'Excelente! O site foi guardado nos favoritos. Agora aparece na barra de favoritos!' },
      ],
    },
    quizQuestions: [
      { question: 'O que são favoritos (bookmarks)?', options: ['Sites perigosos', 'Atalhos para sites que visitas frequentemente', 'Ficheiros do computador', 'Emails importantes'], correctIndex: 1, explanation: 'Favoritos são atalhos que guardam os endereços dos teus sites preferidos para acesso rápido.' },
      { question: 'Como se guarda um site nos favoritos?', options: ['Pressiona a tecla Delete', 'Clica na estrela ao lado da barra de endereço', 'Desliga o computador', 'Fecha o navegador'], correctIndex: 1, explanation: 'Clica na estrela (☆) ao lado da barra de endereço para guardar o site nos teus favoritos.' },
    ],
  });

  lessons.push({
    moduleSlug: 'google-chrome',
    slug: 'imprimir-paginas',
    title: 'Imprimir Páginas Web',
    description: 'Aprende a imprimir o conteúdo de um site.',
    estimatedTime: 5,
    sortOrder: 3,
    content: {
      sections: [
        { type: 'text', content: 'Às vezes precisas de imprimir uma página da internet — uma receita, um bilhete, uma confirmação. O Chrome tem uma função fácil para isso.' },
        { type: 'text', content: 'Para imprimir, usa o atalho **Ctrl + P** ou clica nos três pontos (⋮) no canto superior direito e escolhe **"Imprimir"**.' },
        { type: 'tip', content: 'Antes de imprimir, verifica a pré-visualização. Podes escolher quantas páginas imprimir e se queres imprimir a cores ou a preto e branco.' },
      ],
    },
    simulation: {
      title: 'Imprime uma Página',
      description: 'Vamos praticar a impressão de uma página web.',
      steps: [
        { id: 1, instruction: 'Clica nos **três pontos** (⋮) no canto superior direito.', targetId: 'menu-dots', highlightArea: { x: 93, y: 3, width: 5, height: 5 }, feedback: 'Boa! O menu do Chrome abriu.' },
        { id: 2, instruction: 'Clica na opção **"Imprimir..."**.', targetId: 'print-option', highlightArea: { x: 75, y: 30, width: 20, height: 5 }, feedback: 'Excelente! A janela de impressão abriu. Aqui podes configurar a impressão.' },
        { id: 3, instruction: 'Clica no botão **"Imprimir"** para confirmar.', targetId: 'print-confirm', highlightArea: { x: 75, y: 85, width: 15, height: 6 }, feedback: 'Perfeito! O documento será enviado para a impressora.' },
      ],
    },
    quizQuestions: [
      { question: 'Qual é o atalho de teclado para imprimir?', options: ['Ctrl + I', 'Ctrl + P', 'Ctrl + S', 'Ctrl + D'], correctIndex: 1, explanation: 'Ctrl + P abre a janela de impressão. P de "Print" (imprimir em inglês).' },
      { question: 'O que deves verificar antes de imprimir?', options: ['A data', 'A pré-visualização da impressão', 'O email', 'A password'], correctIndex: 1, explanation: 'Verifica sempre a pré-visualização para garantir que tudo está correto antes de gastar papel e tinta.' },
    ],
  });

  // ----- OUTLOOK -----
  lessons.push({
    moduleSlug: 'outlook',
    slug: 'enviar-email',
    title: 'Enviar um Email',
    description: 'Aprende a escrever e enviar emails no Outlook.',
    estimatedTime: 10,
    sortOrder: 1,
    content: {
      sections: [
        { type: 'text', content: 'O email é uma das formas mais usadas de comunicação digital. Com o Microsoft Outlook, podes enviar e receber emails, como se fossem cartas digitais instantâneas.' },
        { type: 'text', content: 'Para enviar um email, precisas de três coisas:\n1. O **endereço de email** do destinatário (para quem queres enviar)\n2. O **assunto** (o título do email)\n3. A **mensagem** (o que queres dizer)' },
        { type: 'tip', content: 'Escreve sempre um assunto claro e breve. Por exemplo: "Jantar de sábado" em vez de deixar vazio.' },
      ],
    },
    simulation: {
      title: 'Escreve o teu Primeiro Email',
      description: 'Vamos simular o envio de um email no Outlook.',
      steps: [
        { id: 1, instruction: 'Clica no botão **"Novo Email"** no canto superior esquerdo.', targetId: 'new-email', highlightArea: { x: 2, y: 8, width: 15, height: 5 }, feedback: 'Boa! Abriu a janela de composição de email.' },
        { id: 2, instruction: 'Escreve o endereço do destinatário no campo **"Para"**.', targetId: 'to-field', highlightArea: { x: 20, y: 15, width: 70, height: 5 }, feedback: 'Excelente! O endereço do destinatário está preenchido.' },
        { id: 3, instruction: 'Escreve um **assunto** para o email.', targetId: 'subject-field', highlightArea: { x: 20, y: 22, width: 70, height: 5 }, feedback: 'Muito bem! Um bom assunto ajuda o destinatário a saber do que se trata.' },
        { id: 4, instruction: 'Escreve a tua **mensagem** e clica em **Enviar**.', targetId: 'send-button', highlightArea: { x: 2, y: 8, width: 10, height: 5 }, feedback: 'Parabéns! O teu email foi enviado com sucesso!' },
      ],
    },
    quizQuestions: [
      { question: 'O que precisas para enviar um email?', options: ['Só o assunto', 'O endereço do destinatário, assunto e mensagem', 'Apenas a mensagem', 'O número de telefone'], correctIndex: 1, explanation: 'Para enviar um email completo, precisas do endereço do destinatário, um assunto e a mensagem.' },
      { question: 'Porque é importante escrever um assunto no email?', options: ['Não é importante', 'Para o destinatário saber do que se trata antes de abrir', 'Para decorar o email', 'Para o email chegar mais rápido'], correctIndex: 1, explanation: 'O assunto ajuda o destinatário a perceber o conteúdo do email sem ter de o abrir.' },
    ],
  });

  lessons.push({
    moduleSlug: 'outlook',
    slug: 'organizar-pastas',
    title: 'Organizar Emails em Pastas',
    description: 'Aprende a criar pastas e mover emails para as manter organizadas.',
    estimatedTime: 7,
    sortOrder: 2,
    content: {
      sections: [
        { type: 'text', content: 'Com o tempo, a caixa de entrada enche-se de emails. Criar **pastas** ajuda-te a organizar tudo — como gavetas numa cómoda.' },
        { type: 'text', content: 'Podes criar pastas como: "Família", "Médico", "Contas", "Receitas". Depois, moves os emails para a pasta correta.' },
        { type: 'tip', content: 'No Outlook, podes arrastar emails diretamente para as pastas no painel da esquerda.' },
      ],
    },
    simulation: {
      title: 'Organiza a tua Caixa de Entrada',
      steps: [
        { id: 1, instruction: 'Clica com o botão direito em **"Caixa de Entrada"** no painel esquerdo.', targetId: 'inbox', highlightArea: { x: 2, y: 25, width: 18, height: 5 }, feedback: 'Boa! O menu apareceu com várias opções.' },
        { id: 2, instruction: 'Clica em **"Nova Pasta"**.', targetId: 'new-folder-option', highlightArea: { x: 5, y: 35, width: 15, height: 5 }, feedback: 'Excelente! Agora podes dar um nome à pasta.' },
        { id: 3, instruction: 'Escreve **"Família"** e pressiona Enter.', targetId: 'folder-name', highlightArea: { x: 2, y: 40, width: 18, height: 5 }, feedback: 'Perfeito! A pasta "Família" foi criada. Agora podes mover emails para lá.' },
      ],
    },
    quizQuestions: [
      { question: 'Para que servem as pastas no email?', options: ['Para apagar emails', 'Para organizar emails por categorias', 'Para enviar emails mais rápido', 'Para bloquear spam'], correctIndex: 1, explanation: 'As pastas servem para organizar os teus emails em categorias, tornando mais fácil encontrar o que precisas.' },
      { question: 'Como se move um email para uma pasta no Outlook?', options: ['Apaga-se e recria-se', 'Arrasta-se o email para a pasta desejada', 'Imprime-se o email', 'Envia-se de novo'], correctIndex: 1, explanation: 'Podes arrastar o email diretamente para a pasta no painel esquerdo.' },
    ],
  });

  lessons.push({
    moduleSlug: 'outlook',
    slug: 'calendario',
    title: 'Usar o Calendário',
    description: 'Agenda compromissos e lembretes no calendário do Outlook.',
    estimatedTime: 8,
    sortOrder: 3,
    content: {
      sections: [
        { type: 'text', content: 'O Outlook tem um calendário integrado que te ajuda a não esquecer compromissos importantes — consultas médicas, aniversários, reuniões.' },
        { type: 'text', content: 'Para aceder ao calendário, clica no ícone de **calendário** no fundo do painel esquerdo. Para criar um evento, clica no dia e hora desejados.' },
        { type: 'tip', content: 'Podes configurar lembretes para te avisarem antes do evento — por exemplo, 15 minutos ou 1 dia antes.' },
      ],
    },
    simulation: {
      title: 'Cria um Evento no Calendário',
      steps: [
        { id: 1, instruction: 'Clica no ícone do **Calendário** no painel esquerdo.', targetId: 'calendar-icon', highlightArea: { x: 2, y: 90, width: 10, height: 5 }, feedback: 'Boa! O calendário está aberto.' },
        { id: 2, instruction: 'Clica no **dia de amanhã** para criar um novo evento.', targetId: 'tomorrow-cell', highlightArea: { x: 45, y: 40, width: 12, height: 10 }, feedback: 'Excelente! A janela de criação de evento abriu.' },
        { id: 3, instruction: 'Escreve **"Consulta médica"** e clica em **Guardar**.', targetId: 'save-event', highlightArea: { x: 70, y: 15, width: 15, height: 5 }, feedback: 'Perfeito! O teu evento "Consulta médica" foi agendado no calendário.' },
      ],
    },
    quizQuestions: [
      { question: 'Para que serve o calendário do Outlook?', options: ['Para enviar emails', 'Para agendar compromissos e receber lembretes', 'Para editar fotografias', 'Para navegar na internet'], correctIndex: 1, explanation: 'O calendário do Outlook serve para agendar eventos e receber lembretes automáticos.' },
      { question: 'Como se cria um evento no calendário?', options: ['Envia um email para ti mesmo', 'Clica no dia desejado e preenche os detalhes', 'Liga para a Microsoft', 'Instala uma aplicação separada'], correctIndex: 1, explanation: 'Basta clicar no dia desejado, escrever o nome do evento e guardar.' },
    ],
  });

  // ----- WORD -----
  lessons.push({
    moduleSlug: 'word',
    slug: 'criar-documento',
    title: 'Criar um Documento',
    description: 'Aprende a abrir o Word e criar o teu primeiro documento.',
    estimatedTime: 8,
    sortOrder: 1,
    content: {
      sections: [
        { type: 'text', content: 'O Microsoft Word é a aplicação mais usada para escrever documentos — cartas, listas, notas, e muito mais. É como uma folha de papel digital com superpoderes!' },
        { type: 'text', content: 'Quando abres o Word, podes escolher um **documento em branco** ou usar um **modelo** (template) já formatado.' },
        { type: 'tip', content: 'Guarda o teu documento frequentemente com Ctrl + S. Assim nunca perdes o teu trabalho se o computador se desligar.' },
      ],
    },
    simulation: {
      title: 'Cria o teu Primeiro Documento',
      steps: [
        { id: 1, instruction: 'Clica em **"Documento em branco"** para começar.', targetId: 'blank-doc', highlightArea: { x: 15, y: 30, width: 20, height: 25 }, feedback: 'Boa! Um documento novo e vazio abriu.' },
        { id: 2, instruction: 'Escreve: **"A minha primeira carta no Word"**.', targetId: 'doc-area', highlightArea: { x: 15, y: 15, width: 70, height: 60 }, feedback: 'Excelente! Já escreveste o teu primeiro texto no Word!' },
        { id: 3, instruction: 'Pressiona **Ctrl + S** para guardar o documento.', targetId: 'save-button', highlightArea: { x: 2, y: 2, width: 5, height: 4 }, feedback: 'Perfeito! O documento foi guardado. Lembra-te de guardar frequentemente!' },
      ],
    },
    quizQuestions: [
      { question: 'Para que serve o Microsoft Word?', options: ['Para navegar na internet', 'Para criar e editar documentos de texto', 'Para fazer cálculos', 'Para enviar emails'], correctIndex: 1, explanation: 'O Word é a aplicação principal para criar e editar documentos de texto.' },
      { question: 'Qual é o atalho para guardar um documento?', options: ['Ctrl + G', 'Ctrl + S', 'Ctrl + P', 'Ctrl + Q'], correctIndex: 1, explanation: 'Ctrl + S guarda o documento. Usa-o frequentemente para não perderes trabalho!' },
    ],
  });

  lessons.push({
    moduleSlug: 'word',
    slug: 'formatar-texto',
    title: 'Formatar Texto',
    description: 'Aprende a usar negrito, itálico, tamanhos e cores.',
    estimatedTime: 8,
    sortOrder: 2,
    content: {
      sections: [
        { type: 'text', content: 'Formatar texto significa alterar o aspeto visual das palavras — torná-las maiores, a negrito, coloridas ou sublinhadas.' },
        { type: 'text', content: '**Negrito** (Ctrl + B): destaca palavras importantes\n**Itálico** (Ctrl + I): usado para títulos de livros ou ênfase\n**Sublinhado** (Ctrl + U): para realçar informação' },
        { type: 'tip', content: 'Primeiro seleciona o texto (clica e arrasta), depois aplica a formatação. A ordem importa!' },
      ],
    },
    simulation: {
      title: 'Formata um Texto',
      steps: [
        { id: 1, instruction: 'Seleciona a palavra **"importante"** clicando duas vezes nela.', targetId: 'word-to-select', highlightArea: { x: 30, y: 30, width: 15, height: 5 }, feedback: 'Boa! A palavra ficou selecionada (destacada a azul).' },
        { id: 2, instruction: 'Clica no botão **"N"** (Negrito) na barra de ferramentas.', targetId: 'bold-button', highlightArea: { x: 8, y: 8, width: 4, height: 4 }, feedback: 'Excelente! A palavra ficou a negrito — mais grossa e destacada.' },
        { id: 3, instruction: 'Agora clica no **seletor de cor** e escolhe **vermelho**.', targetId: 'color-picker', highlightArea: { x: 25, y: 8, width: 5, height: 4 }, feedback: 'Perfeito! A palavra agora está a negrito e a vermelho. Fica muito visível!' },
      ],
    },
    quizQuestions: [
      { question: 'Qual é o atalho para negrito?', options: ['Ctrl + N', 'Ctrl + B', 'Ctrl + G', 'Ctrl + F'], correctIndex: 1, explanation: 'Ctrl + B coloca o texto a negrito (B de "Bold" em inglês).' },
      { question: 'O que deves fazer antes de formatar texto?', options: ['Guardar o documento', 'Selecionar o texto que queres formatar', 'Fechar o Word', 'Imprimir'], correctIndex: 1, explanation: 'Primeiro seleciona o texto, depois aplica a formatação desejada.' },
    ],
  });

  lessons.push({
    moduleSlug: 'word',
    slug: 'imprimir-documento',
    title: 'Guardar e Imprimir',
    description: 'Aprende a guardar em diferentes formatos e a imprimir.',
    estimatedTime: 6,
    sortOrder: 3,
    content: {
      sections: [
        { type: 'text', content: 'Depois de criar o teu documento, é importante saberes guardá-lo e imprimi-lo corretamente.' },
        { type: 'text', content: '**Guardar**: Ctrl + S guarda o documento no mesmo sítio.\n**Guardar Como**: permite escolher um novo nome, localização ou formato (como PDF).\n**Imprimir**: Ctrl + P abre a janela de impressão.' },
        { type: 'tip', content: 'Se precisas de enviar o documento por email e não queres que seja editado, guarda-o como PDF.' },
      ],
    },
    simulation: {
      title: 'Guarda e Imprime',
      steps: [
        { id: 1, instruction: 'Clica em **Ficheiro** no canto superior esquerdo.', targetId: 'file-menu', highlightArea: { x: 0, y: 0, width: 8, height: 4 }, feedback: 'Boa! O menu Ficheiro abriu.' },
        { id: 2, instruction: 'Clica em **"Guardar Como"** para escolher onde guardar.', targetId: 'save-as', highlightArea: { x: 5, y: 25, width: 20, height: 5 }, feedback: 'Excelente! Agora podes escolher o formato e local.' },
        { id: 3, instruction: 'Escolhe **PDF** no formato e clica em **Guardar**.', targetId: 'pdf-format', highlightArea: { x: 50, y: 60, width: 25, height: 5 }, feedback: 'Perfeito! O documento foi guardado como PDF — ideal para enviar por email!' },
      ],
    },
    quizQuestions: [
      { question: 'Qual é a vantagem de guardar como PDF?', options: ['O ficheiro fica maior', 'O documento não pode ser editado facilmente', 'Fica mais bonito', 'Imprime mais rápido'], correctIndex: 1, explanation: 'O PDF mantém o formato e é difícil de editar, ideal para partilhar documentos finais.' },
      { question: 'O que faz "Guardar Como"?', options: ['Apaga o documento', 'Permite escolher novo nome, local ou formato', 'Envia por email', 'Imprime automaticamente'], correctIndex: 1, explanation: '"Guardar Como" permite escolher um novo nome, localização ou formato para o documento.' },
    ],
  });

  // ----- EXCEL -----
  lessons.push({
    moduleSlug: 'excel',
    slug: 'folha-calculo',
    title: 'A Folha de Cálculo',
    description: 'Conhece a interface do Excel e as suas células.',
    estimatedTime: 8,
    sortOrder: 1,
    content: {
      sections: [
        { type: 'text', content: 'O Microsoft Excel é uma aplicação para trabalhar com números e dados organizados em tabelas. É muito útil para listas, orçamentos e cálculos simples.' },
        { type: 'text', content: 'A folha de cálculo é feita de **células** — pequenas caixas organizadas em **colunas** (letras: A, B, C...) e **linhas** (números: 1, 2, 3...). Cada célula tem um endereço, como A1, B3, etc.' },
        { type: 'tip', content: 'Pensa no Excel como uma tabela muito grande. Cada célula é como um quadradinho onde escreves um número, texto ou fórmula.' },
      ],
    },
    simulation: {
      title: 'Conhece a Folha de Cálculo',
      steps: [
        { id: 1, instruction: 'Clica na célula **A1** (primeira célula, canto superior esquerdo).', targetId: 'cell-a1', highlightArea: { x: 8, y: 15, width: 12, height: 5 }, feedback: 'Boa! Selecionaste a célula A1. Repara que está destacada com uma borda.' },
        { id: 2, instruction: 'Escreve **"Nome"** e pressiona a tecla Tab para ir para B1.', targetId: 'cell-b1', highlightArea: { x: 20, y: 15, width: 12, height: 5 }, feedback: 'Excelente! Escreveste na célula A1 e moveste para B1.' },
        { id: 3, instruction: 'Escreve **"Idade"** e pressiona Enter.', targetId: 'cell-enter', highlightArea: { x: 20, y: 15, width: 12, height: 5 }, feedback: 'Perfeito! Criaste o cabeçalho de uma tabela simples com Nome e Idade!' },
      ],
    },
    quizQuestions: [
      { question: 'O que é uma célula no Excel?', options: ['Um tipo de fórmula', 'Uma caixa onde escreves dados, identificada por coluna e linha', 'Um botão da barra de ferramentas', 'Um tipo de documento'], correctIndex: 1, explanation: 'Cada célula é uma caixa na interseção de uma coluna (letra) e uma linha (número), como A1.' },
      { question: 'Qual é o endereço da célula na coluna B, linha 3?', options: ['3B', 'B3', 'B-3', 'Célula 3'], correctIndex: 1, explanation: 'O endereço é a letra da coluna seguida do número da linha: B3.' },
    ],
  });

  lessons.push({
    moduleSlug: 'excel',
    slug: 'formulas-simples',
    title: 'Fórmulas Simples',
    description: 'Aprende a fazer cálculos automáticos com fórmulas.',
    estimatedTime: 10,
    sortOrder: 2,
    content: {
      sections: [
        { type: 'text', content: 'O grande poder do Excel são as **fórmulas** — instruções que fazem cálculos automáticos. Todas as fórmulas começam com o sinal **=**.' },
        { type: 'text', content: '**=A1+B1** → Soma os valores de A1 e B1\n**=A1-B1** → Subtrai\n**=A1*B1** → Multiplica\n**=SOMA(A1:A10)** → Soma todas as células de A1 até A10' },
        { type: 'tip', content: 'A fórmula SOMA é a mais usada. Exemplo: =SOMA(A1:A5) soma tudo de A1 até A5.' },
      ],
    },
    simulation: {
      title: 'Faz Cálculos no Excel',
      steps: [
        { id: 1, instruction: 'Clica na célula **A1** e escreve **10**.', targetId: 'cell-a1', highlightArea: { x: 8, y: 15, width: 12, height: 5 }, feedback: 'Boa! Escreveste o número 10 na célula A1.' },
        { id: 2, instruction: 'Clica na célula **A2** e escreve **20**.', targetId: 'cell-a2', highlightArea: { x: 8, y: 20, width: 12, height: 5 }, feedback: 'Excelente! Agora tens dois números para somar.' },
        { id: 3, instruction: 'Clica na célula **A3**, escreve **=A1+A2** e pressiona Enter.', targetId: 'cell-a3', highlightArea: { x: 8, y: 25, width: 12, height: 5 }, feedback: 'Perfeito! A célula A3 mostra 30 — o resultado da soma automática! Se mudares A1 ou A2, o resultado atualiza-se sozinho.' },
      ],
    },
    quizQuestions: [
      { question: 'Com que símbolo começa uma fórmula no Excel?', options: ['+ (mais)', '= (igual)', '# (cardinal)', '@ (arroba)'], correctIndex: 1, explanation: 'Todas as fórmulas no Excel começam com o sinal = (igual).' },
      { question: 'O que faz a fórmula =SOMA(A1:A5)?', options: ['Apaga as células', 'Soma os valores de A1 até A5', 'Conta o número de células', 'Ordena os valores'], correctIndex: 1, explanation: 'A fórmula SOMA calcula a soma de todas as células no intervalo indicado.' },
    ],
  });

  lessons.push({
    moduleSlug: 'excel',
    slug: 'tabelas',
    title: 'Criar Tabelas',
    description: 'Organiza dados em tabelas formatadas.',
    estimatedTime: 7,
    sortOrder: 3,
    content: {
      sections: [
        { type: 'text', content: 'As tabelas no Excel organizam os teus dados de forma visual e permitem filtrar e ordenar facilmente.' },
        { type: 'text', content: 'Para criar uma tabela: seleciona os dados → vai a **Inserir** → **Tabela**. O Excel formata automaticamente com cores alternadas.' },
        { type: 'tip', content: 'As tabelas têm filtros automáticos — clica nas setas do cabeçalho para ordenar ou filtrar os dados.' },
      ],
    },
    simulation: {
      title: 'Cria uma Tabela',
      steps: [
        { id: 1, instruction: 'Seleciona as células de **A1 até C4** arrastando o rato.', targetId: 'select-range', highlightArea: { x: 8, y: 15, width: 36, height: 20 }, feedback: 'Boa! Selecionaste a área para a tabela.' },
        { id: 2, instruction: 'Clica no separador **"Inserir"** na barra de ferramentas.', targetId: 'insert-tab', highlightArea: { x: 12, y: 3, width: 8, height: 4 }, feedback: 'Excelente! O separador Inserir tem muitas opções úteis.' },
        { id: 3, instruction: 'Clica em **"Tabela"** e confirma.', targetId: 'table-button', highlightArea: { x: 10, y: 8, width: 10, height: 5 }, feedback: 'Perfeito! Os dados estão agora formatados como uma tabela com filtros automáticos!' },
      ],
    },
    quizQuestions: [
      { question: 'Qual é a vantagem de usar tabelas no Excel?', options: ['Gastam menos memória', 'Permitem filtrar e ordenar dados facilmente', 'São obrigatórias', 'Protegem o documento'], correctIndex: 1, explanation: 'As tabelas formatadas permitem filtrar, ordenar e visualizar dados de forma mais organizada.' },
    ],
  });

  // Remaining modules with shorter lesson definitions
  // ----- GOOGLE KEEP -----
  lessons.push(
    { moduleSlug: 'google-keep', slug: 'criar-notas', title: 'Criar Notas', description: 'Aprende a criar e organizar notas rápidas.', estimatedTime: 6, sortOrder: 1, content: { sections: [{ type: 'text', content: 'O Google Keep é uma aplicação simples e prática para tomares notas rápidas. Funciona como post-its digitais que ficam guardados na nuvem.' }, { type: 'text', content: 'Para criar uma nota, basta clicares em **"Criar uma nota"** e começar a escrever. Podes adicionar um título e o conteúdo da nota.' }, { type: 'tip', content: 'As notas ficam guardadas automaticamente — não precisas de clicar em "Guardar"!' }] }, simulation: { title: 'Cria a tua Primeira Nota', steps: [{ id: 1, instruction: 'Clica em **"Criar uma nota"** no topo da página.', targetId: 'create-note', highlightArea: { x: 20, y: 10, width: 60, height: 8 }, feedback: 'Boa! A área de escrita abriu.' }, { id: 2, instruction: 'Escreve o título: **"Lista de compras"**.', targetId: 'note-title', highlightArea: { x: 20, y: 10, width: 60, height: 5 }, feedback: 'Excelente! Agora adiciona o conteúdo.' }, { id: 3, instruction: 'Escreve: **"Pão, leite, fruta"** e clica fora da nota.', targetId: 'note-body', highlightArea: { x: 20, y: 15, width: 60, height: 10 }, feedback: 'Perfeito! A nota foi guardada automaticamente. Podes vê-la a qualquer momento!' }] }, quizQuestions: [{ question: 'O Google Keep guarda as notas automaticamente?', options: ['Não, tens de clicar em Guardar', 'Sim, guarda automaticamente', 'Só se tiveres internet', 'Apenas depois de fechar'], correctIndex: 1, explanation: 'O Google Keep guarda as notas automaticamente à medida que escreves.' }] },
    { moduleSlug: 'google-keep', slug: 'listas-lembretes', title: 'Listas e Lembretes', description: 'Cria listas de tarefas e define lembretes.', estimatedTime: 7, sortOrder: 2, content: { sections: [{ type: 'text', content: 'No Google Keep podes criar **listas de verificação** — perfeitas para listas de compras, tarefas do dia ou coisas para não esquecer.' }, { type: 'text', content: 'Para criar uma lista, clica no ícone de **lista com marcas** (☑) quando crias uma nota. Cada item tem uma caixa de verificação.' }, { type: 'tip', content: 'Quando completares um item, clica na caixa para o riscar. Assim sabes o que já fizeste!' }] }, simulation: { title: 'Cria uma Lista', steps: [{ id: 1, instruction: 'Clica no ícone **lista** (☑) na barra de ferramentas.', targetId: 'list-icon', highlightArea: { x: 35, y: 20, width: 5, height: 5 }, feedback: 'Boa! Uma lista com caixas de verificação abriu.' }, { id: 2, instruction: 'Escreve **"Ir ao banco"** e pressiona Enter para adicionar mais.', targetId: 'list-item', highlightArea: { x: 20, y: 15, width: 60, height: 5 }, feedback: 'Excelente! Adicionaste um item à lista.' }, { id: 3, instruction: 'Clica na **caixa** ao lado do item para o marcar como feito.', targetId: 'checkbox', highlightArea: { x: 18, y: 15, width: 3, height: 3 }, feedback: 'Perfeito! O item foi riscado. Boa prática para organizar o teu dia!' }] }, quizQuestions: [{ question: 'O que acontece quando clicas na caixa de verificação de um item?', options: ['O item é apagado', 'O item é riscado, indicando que está feito', 'A lista fecha', 'Nada acontece'], correctIndex: 1, explanation: 'Ao clicar na caixa, o item é riscado para indicar que já foi concluído.' }] },
    { moduleSlug: 'google-keep', slug: 'cores-etiquetas', title: 'Cores e Etiquetas', description: 'Organiza as notas com cores e etiquetas.', estimatedTime: 5, sortOrder: 3, content: { sections: [{ type: 'text', content: 'Podes dar **cores** diferentes às tuas notas para as organizar visualmente. Por exemplo: vermelho para urgente, verde para pessoal, azul para trabalho.' }, { type: 'tip', content: 'As **etiquetas** funcionam como categorias. Cria etiquetas como "Receitas", "Saúde", "Casa" para encontrar notas rapidamente.' }] }, simulation: { title: 'Adiciona Cor a uma Nota', steps: [{ id: 1, instruction: 'Clica nos **três pontos** (⋮) na nota.', targetId: 'note-menu', highlightArea: { x: 75, y: 15, width: 5, height: 5 }, feedback: 'Boa! O menu da nota abriu.' }, { id: 2, instruction: 'Clica na **paleta de cores** e escolhe **amarelo**.', targetId: 'color-palette', highlightArea: { x: 30, y: 40, width: 40, height: 8 }, feedback: 'Excelente! A nota agora tem fundo amarelo — fácil de distinguir!' }] }, quizQuestions: [{ question: 'Para que servem as cores nas notas do Google Keep?', options: ['Para imprimir a cores', 'Para organizar visualmente as notas', 'Para partilhar com amigos', 'São obrigatórias'], correctIndex: 1, explanation: 'As cores ajudam a organizar visualmente as notas por categorias ou prioridades.' }] }
  );

  // ----- IMPRESSORA -----
  lessons.push(
    { moduleSlug: 'impressora', slug: 'imprimir-documentos', title: 'Imprimir Documentos', description: 'Aprende a imprimir documentos do computador.', estimatedTime: 8, sortOrder: 1, content: { sections: [{ type: 'text', content: 'Imprimir é passar o que tens no ecrã para o papel. Podes imprimir documentos do Word, páginas da internet, fotografias e muito mais.' }, { type: 'text', content: 'Na maioria das aplicações, usas o atalho **Ctrl + P** para abrir a janela de impressão. Lá podes escolher a impressora, o número de cópias e outras opções.' }, { type: 'tip', content: 'Verifica se a impressora está ligada e tem papel e tinta antes de mandares imprimir!' }] }, simulation: { title: 'Imprime um Documento', steps: [{ id: 1, instruction: 'Pressiona **Ctrl + P** para abrir a janela de impressão.', targetId: 'print-dialog', highlightArea: { x: 20, y: 10, width: 60, height: 80 }, feedback: 'Boa! A janela de impressão abriu.' }, { id: 2, instruction: 'Verifica que a **impressora correta** está selecionada.', targetId: 'printer-select', highlightArea: { x: 25, y: 20, width: 50, height: 6 }, feedback: 'Excelente! A impressora está selecionada.' }, { id: 3, instruction: 'Clica em **Imprimir** para enviar o documento.', targetId: 'print-button', highlightArea: { x: 65, y: 80, width: 15, height: 6 }, feedback: 'Perfeito! O documento está a ser impresso!' }] }, quizQuestions: [{ question: 'Qual é o atalho universal para imprimir?', options: ['Ctrl + I', 'Ctrl + P', 'Ctrl + S', 'Alt + P'], correctIndex: 1, explanation: 'Ctrl + P é o atalho universal para abrir a janela de impressão em quase todas as aplicações.' }] },
    { moduleSlug: 'impressora', slug: 'fila-impressao', title: 'Fila de Impressão', description: 'Gere documentos na fila e resolve problemas.', estimatedTime: 6, sortOrder: 2, content: { sections: [{ type: 'text', content: 'A **fila de impressão** é a lista de documentos que estão à espera de ser impressos. Podes ver o estado, cancelar ou pausar impressões.' }, { type: 'text', content: 'Para aceder à fila: clica no ícone da impressora na barra de tarefas (junto ao relógio), ou vai a **Definições → Impressoras**.' }, { type: 'tip', content: 'Se a impressão bloqueou, tenta cancelar todos os documentos na fila e mandar imprimir de novo.' }] }, simulation: { title: 'Gere a Fila de Impressão', steps: [{ id: 1, instruction: 'Clica no ícone da **impressora** na barra de tarefas.', targetId: 'printer-icon', highlightArea: { x: 85, y: 92, width: 5, height: 5 }, feedback: 'Boa! A fila de impressão abriu.' }, { id: 2, instruction: 'Clica com o botão direito no documento **bloqueado** e escolhe **Cancelar**.', targetId: 'cancel-print', highlightArea: { x: 30, y: 40, width: 40, height: 6 }, feedback: 'Excelente! O documento bloqueado foi cancelado. A fila está limpa.' }] }, quizQuestions: [{ question: 'O que fazer se a impressão bloqueou?', options: ['Desligar o computador', 'Cancelar os documentos na fila e tentar de novo', 'Comprar uma impressora nova', 'Esperar uma hora'], correctIndex: 1, explanation: 'Cancela os documentos bloqueados na fila e tenta imprimir novamente.' }] },
    { moduleSlug: 'impressora', slug: 'digitalizar', title: 'Digitalizar Documentos', description: 'Aprende a transformar documentos em papel em ficheiros digitais.', estimatedTime: 7, sortOrder: 3, content: { sections: [{ type: 'text', content: '**Digitalizar** (ou "scanear") é o contrário de imprimir: transformas um documento em papel num ficheiro digital no computador.' }, { type: 'text', content: 'A maioria das impressoras modernas tem função de scanner. Colocas o documento no vidro do scanner, fechas a tampa e usas o software da impressora para digitalizar.' }, { type: 'tip', content: 'Guarda os documentos digitalizados como PDF — é o formato mais universal e profissional.' }] }, simulation: { title: 'Digitaliza um Documento', steps: [{ id: 1, instruction: 'Abre a aplicação **Scanner do Windows**.', targetId: 'scanner-app', highlightArea: { x: 48, y: 92, width: 8, height: 6 }, feedback: 'Boa! A aplicação do scanner abriu.' }, { id: 2, instruction: 'Escolhe o formato **PDF** e clica em **Digitalizar**.', targetId: 'scan-button', highlightArea: { x: 70, y: 80, width: 15, height: 6 }, feedback: 'Excelente! O documento está a ser digitalizado!' }, { id: 3, instruction: 'Clica em **Guardar** para salvar o ficheiro no computador.', targetId: 'save-scan', highlightArea: { x: 70, y: 10, width: 15, height: 5 }, feedback: 'Perfeito! O documento foi digitalizado e guardado no computador.' }] }, quizQuestions: [{ question: 'O que é digitalizar?', options: ['Imprimir em grande formato', 'Transformar um documento em papel num ficheiro digital', 'Enviar por email', 'Apagar ficheiros'], correctIndex: 1, explanation: 'Digitalizar é converter um documento físico (papel) num ficheiro digital no computador.' }] }
  );

  // ----- FACEBOOK -----
  lessons.push(
    { moduleSlug: 'facebook', slug: 'navegar-feed', title: 'Navegar no Feed', description: 'Aprende a ver e interagir com publicações.', estimatedTime: 8, sortOrder: 1, content: { sections: [{ type: 'text', content: 'O **feed de notícias** do Facebook é a página principal onde vês publicações dos teus amigos, páginas que segues e grupos. Funciona como um jornal personalizado.' }, { type: 'text', content: 'Podes interagir com as publicações de várias formas:\n• **Gosto** (👍) — mostra que gostaste\n• **Comentar** — escreve a tua opinião\n• **Partilhar** — mostra a publicação aos teus amigos' }, { type: 'tip', content: 'Se vires algo que não gostas, clica nos três pontos (⋯) da publicação e escolhe "Ocultar" ou "Não quero ver isto".' }] }, simulation: { title: 'Interage com o Feed', steps: [{ id: 1, instruction: 'Clica no botão **👍 Gosto** numa publicação.', targetId: 'like-button', highlightArea: { x: 10, y: 55, width: 10, height: 5 }, feedback: 'Boa! Deste gosto na publicação. O autor vai ficar contente!' }, { id: 2, instruction: 'Clica em **Comentar** e escreve uma mensagem.', targetId: 'comment-button', highlightArea: { x: 35, y: 55, width: 12, height: 5 }, feedback: 'Excelente! O teu comentário ficou visível para todos.' }, { id: 3, instruction: 'Clica em **Partilhar** para partilhar a publicação.', targetId: 'share-button', highlightArea: { x: 60, y: 55, width: 12, height: 5 }, feedback: 'Perfeito! A publicação foi partilhada no teu perfil.' }] }, quizQuestions: [{ question: 'O que é o feed de notícias do Facebook?', options: ['Uma lista de notícias do país', 'A página com publicações dos amigos e páginas que segues', 'Um chat privado', 'A tua lista de contactos'], correctIndex: 1, explanation: 'O feed de notícias mostra publicações dos teus amigos, páginas e grupos que segues.' }] },
    { moduleSlug: 'facebook', slug: 'publicar-conteudo', title: 'Publicar Conteúdo', description: 'Aprende a criar publicações com texto e fotos.', estimatedTime: 7, sortOrder: 2, content: { sections: [{ type: 'text', content: 'Podes partilhar o que quiseres no Facebook: textos, fotografias, vídeos, ou simplesmente dizer como te sentes.' }, { type: 'text', content: 'Para publicar, clica na caixa que diz **"Em que estás a pensar?"** no topo do feed. Escreve o teu texto, adiciona fotos se quiseres, e clica em **Publicar**.' }, { type: 'tip', content: 'Podes escolher quem vê a tua publicação: Público (todos), Amigos (só amigos), ou Só eu (privado).' }] }, simulation: { title: 'Cria uma Publicação', steps: [{ id: 1, instruction: 'Clica em **"Em que estás a pensar?"**.', targetId: 'create-post', highlightArea: { x: 20, y: 10, width: 60, height: 8 }, feedback: 'Boa! A janela de publicação abriu.' }, { id: 2, instruction: 'Escreve: **"Bom dia a todos! ☀️"**.', targetId: 'post-text', highlightArea: { x: 15, y: 25, width: 70, height: 20 }, feedback: 'Excelente! A mensagem está escrita.' }, { id: 3, instruction: 'Clica em **Publicar**.', targetId: 'publish-button', highlightArea: { x: 65, y: 70, width: 15, height: 6 }, feedback: 'Perfeito! A tua publicação está no ar! Os teus amigos podem vê-la.' }] }, quizQuestions: [{ question: 'Quem pode ver as tuas publicações no Facebook?', options: ['Sempre toda a gente', 'Depende da configuração de privacidade que escolheres', 'Só tu', 'Ninguém'], correctIndex: 1, explanation: 'Podes controlar quem vê cada publicação: Público, Amigos, ou Só eu.' }] },
    { moduleSlug: 'facebook', slug: 'mensagens-grupos', title: 'Mensagens e Grupos', description: 'Envia mensagens privadas e participa em grupos.', estimatedTime: 7, sortOrder: 3, content: { sections: [{ type: 'text', content: 'O **Messenger** é o chat do Facebook. Podes enviar mensagens privadas a amigos e familiares, como se fosse um SMS mas grátis.' }, { type: 'text', content: 'Os **grupos** são comunidades dentro do Facebook. Existem grupos de tudo: receitas, jardinagem, bairros, famílias. Podes juntar-te a grupos e participar nas conversas.' }, { type: 'tip', content: 'Cuidado com grupos públicos — tudo o que publicares é visível para todos os membros.' }] }, simulation: { title: 'Envia uma Mensagem', steps: [{ id: 1, instruction: 'Clica no ícone do **Messenger** (💬) no topo da página.', targetId: 'messenger-icon', highlightArea: { x: 85, y: 2, width: 5, height: 5 }, feedback: 'Boa! O painel de mensagens abriu.' }, { id: 2, instruction: 'Clica em **"Nova mensagem"** para começar uma conversa.', targetId: 'new-message', highlightArea: { x: 70, y: 10, width: 20, height: 5 }, feedback: 'Excelente! Agora escolhe para quem queres enviar.' }, { id: 3, instruction: 'Escreve o nome de um amigo e envia uma mensagem.', targetId: 'send-message', highlightArea: { x: 70, y: 85, width: 20, height: 6 }, feedback: 'Perfeito! A mensagem foi enviada!' }] }, quizQuestions: [{ question: 'O que é o Messenger?', options: ['Um jogo do Facebook', 'O sistema de mensagens privadas do Facebook', 'Uma rede social diferente', 'Um tipo de email'], correctIndex: 1, explanation: 'O Messenger é o chat do Facebook para enviar mensagens privadas a amigos e familiares.' }] }
  );

  // ----- INSTAGRAM -----
  lessons.push(
    { moduleSlug: 'instagram', slug: 'ver-stories', title: 'Ver Stories e Feed', description: 'Aprende a navegar no Instagram.', estimatedTime: 7, sortOrder: 1, content: { sections: [{ type: 'text', content: 'O Instagram é uma rede social focada em **fotografias e vídeos**. O feed mostra publicações das pessoas que segues.' }, { type: 'text', content: 'As **Stories** são publicações que desaparecem após 24 horas. Aparecem em círculos coloridos no topo do ecrã. Clica num círculo para ver a story.' }, { type: 'tip', content: 'Para avançar uma story, toca no lado direito do ecrã. Para voltar atrás, toca no lado esquerdo.' }] }, simulation: { title: 'Navega no Instagram', steps: [{ id: 1, instruction: 'Clica numa **story** (círculo colorido) no topo do ecrã.', targetId: 'story-circle', highlightArea: { x: 10, y: 5, width: 8, height: 10 }, feedback: 'Boa! A story abriu em ecrã inteiro.' }, { id: 2, instruction: 'Toca no **lado direito** para avançar para a próxima story.', targetId: 'next-story', highlightArea: { x: 70, y: 20, width: 25, height: 60 }, feedback: 'Excelente! Avançaste para a próxima story.' }, { id: 3, instruction: 'Clica no **X** para voltar ao feed.', targetId: 'close-story', highlightArea: { x: 92, y: 3, width: 5, height: 5 }, feedback: 'Perfeito! Voltaste ao feed principal.' }] }, quizQuestions: [{ question: 'Quanto tempo dura uma story no Instagram?', options: ['Para sempre', '1 hora', '24 horas', '1 semana'], correctIndex: 2, explanation: 'As stories desaparecem automaticamente após 24 horas.' }] },
    { moduleSlug: 'instagram', slug: 'seguir-contas', title: 'Seguir Contas', description: 'Encontra e segue contas interessantes.', estimatedTime: 6, sortOrder: 2, content: { sections: [{ type: 'text', content: 'No Instagram, **seguir** alguém significa que as publicações dessa pessoa aparecerão no teu feed. Podes seguir amigos, famílias, páginas de receitas, jardinagem, etc.' }, { type: 'text', content: 'Para encontrar contas: usa a **lupa** (🔍) na parte inferior. Pesquisa por nome ou tema. Clica em **Seguir** no perfil da conta.' }, { type: 'tip', content: 'Não precisas de seguir quem não conheces. Segue apenas contas que te interessam!' }] }, simulation: { title: 'Segue uma Conta', steps: [{ id: 1, instruction: 'Clica no ícone da **lupa** (🔍) no fundo do ecrã.', targetId: 'search-icon', highlightArea: { x: 28, y: 92, width: 8, height: 6 }, feedback: 'Boa! A página de pesquisa abriu.' }, { id: 2, instruction: 'Escreve **"receitas portuguesas"** na barra de pesquisa.', targetId: 'search-bar', highlightArea: { x: 10, y: 5, width: 80, height: 6 }, feedback: 'Excelente! Resultados de contas de receitas apareceram.' }, { id: 3, instruction: 'Clica no botão **Seguir** ao lado de uma conta.', targetId: 'follow-button', highlightArea: { x: 70, y: 25, width: 15, height: 5 }, feedback: 'Perfeito! Agora vais ver as publicações desta conta no teu feed!' }] }, quizQuestions: [{ question: 'O que significa "seguir" alguém no Instagram?', options: ['Enviar-lhe uma mensagem', 'Ver as publicações dessa pessoa no teu feed', 'Bloquear essa pessoa', 'Partilhar as tuas fotos'], correctIndex: 1, explanation: 'Seguir alguém faz com que as publicações dessa conta apareçam no teu feed.' }] },
    { moduleSlug: 'instagram', slug: 'mensagens-diretas', title: 'Mensagens Diretas', description: 'Envia mensagens privadas no Instagram.', estimatedTime: 5, sortOrder: 3, content: { sections: [{ type: 'text', content: 'As **mensagens diretas** (DMs) são mensagens privadas dentro do Instagram. Podes enviar textos, fotos e vídeos.' }, { type: 'text', content: 'Para aceder às mensagens, clica no ícone do **avião de papel** (✉️) no canto superior direito do feed.' }] }, simulation: { title: 'Envia uma Mensagem Direta', steps: [{ id: 1, instruction: 'Clica no ícone do **avião de papel** no canto superior.', targetId: 'dm-icon', highlightArea: { x: 90, y: 2, width: 6, height: 5 }, feedback: 'Boa! As mensagens diretas abriram.' }, { id: 2, instruction: 'Clica em **"Nova mensagem"** e escolhe um contacto.', targetId: 'new-dm', highlightArea: { x: 70, y: 5, width: 20, height: 5 }, feedback: 'Excelente! Agora escreve a tua mensagem.' }, { id: 3, instruction: 'Escreve uma mensagem e clica em **Enviar**.', targetId: 'send-dm', highlightArea: { x: 80, y: 90, width: 12, height: 5 }, feedback: 'Perfeito! Mensagem enviada com sucesso!' }] }, quizQuestions: [{ question: 'As mensagens diretas são visíveis para todos?', options: ['Sim, todos podem ver', 'Não, são privadas entre os participantes', 'Depende da configuração', 'Sim, se tiveres conta pública'], correctIndex: 1, explanation: 'As mensagens diretas são privadas — só tu e o destinatário as podem ver.' }] }
  );

  // ----- MICROSOFT STORE -----
  lessons.push(
    { moduleSlug: 'microsoft-store', slug: 'encontrar-apps', title: 'Encontrar Aplicações', description: 'Aprende a pesquisar e encontrar apps na Store.', estimatedTime: 6, sortOrder: 1, content: { sections: [{ type: 'text', content: 'A Microsoft Store é a "loja" oficial do Windows onde podes instalar aplicações com segurança. É como uma App Store para o computador.' }, { type: 'text', content: 'Podes encontrar apps gratuitas e pagas. A Store garante que as aplicações são seguras e atualizadas.' }, { type: 'tip', content: 'Instala apps apenas da Microsoft Store ou de sites oficiais para manteres o computador seguro.' }] }, simulation: { title: 'Explora a Microsoft Store', steps: [{ id: 1, instruction: 'Clica na **barra de pesquisa** no topo da Store.', targetId: 'store-search', highlightArea: { x: 25, y: 5, width: 50, height: 6 }, feedback: 'Boa! Agora podes pesquisar aplicações.' }, { id: 2, instruction: 'Escreve **"Spotify"** e pressiona Enter.', targetId: 'search-input', highlightArea: { x: 25, y: 5, width: 50, height: 6 }, feedback: 'Excelente! Os resultados da pesquisa apareceram.' }, { id: 3, instruction: 'Clica na aplicação **Spotify** nos resultados.', targetId: 'app-result', highlightArea: { x: 10, y: 20, width: 80, height: 15 }, feedback: 'Perfeito! A página da aplicação abriu com todos os detalhes.' }] }, quizQuestions: [{ question: 'Porque é mais seguro instalar apps da Microsoft Store?', options: ['São mais baratas', 'São verificadas pela Microsoft', 'São mais bonitas', 'Não precisam de internet'], correctIndex: 1, explanation: 'As aplicações da Store são verificadas pela Microsoft, garantindo que são seguras.' }] },
    { moduleSlug: 'microsoft-store', slug: 'instalar-atualizar', title: 'Instalar e Atualizar', description: 'Instala novas apps e mantém-nas atualizadas.', estimatedTime: 7, sortOrder: 2, content: { sections: [{ type: 'text', content: 'Para instalar uma aplicação, encontra-a na Store e clica no botão **"Obter"** (para apps gratuitas) ou **"Comprar"** (para apps pagas).' }, { type: 'text', content: 'As atualizações mantêm as apps seguras e com novas funcionalidades. A Store pode atualizar automaticamente, mas podes verificar manualmente.' }, { type: 'tip', content: 'Vai a **Biblioteca** (no fundo do menu esquerdo) para ver as atualizações disponíveis.' }] }, simulation: { title: 'Instala uma Aplicação', steps: [{ id: 1, instruction: 'Clica no botão **"Obter"** para instalar a aplicação.', targetId: 'get-button', highlightArea: { x: 60, y: 25, width: 15, height: 6 }, feedback: 'Boa! A aplicação está a ser instalada.' }, { id: 2, instruction: 'Espera que a instalação termine e clica em **"Abrir"**.', targetId: 'open-button', highlightArea: { x: 60, y: 25, width: 15, height: 6 }, feedback: 'Excelente! A aplicação está instalada e pronta a usar!' }] }, quizQuestions: [{ question: 'O que significa o botão "Obter" na Microsoft Store?', options: ['Comprar a aplicação', 'Instalar a aplicação gratuitamente', 'Remover a aplicação', 'Atualizar a aplicação'], correctIndex: 1, explanation: 'O botão "Obter" indica que a aplicação é gratuita e será instalada no computador.' }] }
  );

  // ----- SPOTIFY -----
  lessons.push(
    { moduleSlug: 'spotify', slug: 'ouvir-musica', title: 'Ouvir Música', description: 'Aprende a pesquisar e ouvir músicas no Spotify.', estimatedTime: 7, sortOrder: 1, content: { sections: [{ type: 'text', content: 'O Spotify é uma aplicação para ouvir música online. Tens milhões de músicas disponíveis — desde fado a música clássica, pop e muito mais!' }, { type: 'text', content: 'Na versão gratuita, ouves música com anúncios ocasionais. Na versão Premium (paga), não há anúncios e podes ouvir offline.' }, { type: 'tip', content: 'Usa a barra de pesquisa para encontrar as tuas músicas ou artistas favoritos!' }] }, simulation: { title: 'Ouve a tua Primeira Música', steps: [{ id: 1, instruction: 'Clica na **barra de pesquisa** (🔍) no topo.', targetId: 'spotify-search', highlightArea: { x: 20, y: 5, width: 50, height: 6 }, feedback: 'Boa! Agora pesquisa o que quiseres ouvir.' }, { id: 2, instruction: 'Escreve **"Amália Rodrigues"** e pressiona Enter.', targetId: 'search-input', highlightArea: { x: 20, y: 5, width: 50, height: 6 }, feedback: 'Excelente! Os resultados apareceram.' }, { id: 3, instruction: 'Clica no botão **▶ Play** numa música.', targetId: 'play-button', highlightArea: { x: 5, y: 35, width: 8, height: 5 }, feedback: 'Perfeito! A música está a tocar! Aproveita!' }] }, quizQuestions: [{ question: 'O Spotify é gratuito?', options: ['Não, é sempre pago', 'Sim, tem uma versão gratuita com anúncios', 'Só para jovens', 'Apenas o primeiro mês'], correctIndex: 1, explanation: 'O Spotify tem uma versão gratuita (com anúncios) e uma versão Premium (paga, sem anúncios).' }] },
    { moduleSlug: 'spotify', slug: 'criar-playlists', title: 'Criar Playlists', description: 'Organiza as tuas músicas favoritas em playlists.', estimatedTime: 6, sortOrder: 2, content: { sections: [{ type: 'text', content: 'Uma **playlist** é uma lista de músicas que crias tu. Podes fazer playlists para diferentes momentos: "Músicas para cozinhar", "Fado", "Relaxar".' }, { type: 'text', content: 'Para criar uma playlist: clica em **"+"** no painel esquerdo → **"Criar playlist"**. Dá-lhe um nome e começa a adicionar músicas.' }] }, simulation: { title: 'Cria a tua Playlist', steps: [{ id: 1, instruction: 'Clica no botão **"+"** no painel esquerdo.', targetId: 'create-playlist', highlightArea: { x: 2, y: 15, width: 15, height: 5 }, feedback: 'Boa! As opções de criação apareceram.' }, { id: 2, instruction: 'Clica em **"Criar playlist"**.', targetId: 'playlist-option', highlightArea: { x: 2, y: 20, width: 20, height: 5 }, feedback: 'Excelente! A playlist foi criada. Agora dá-lhe um nome.' }, { id: 3, instruction: 'Escreve **"As minhas favoritas"** como nome da playlist.', targetId: 'playlist-name', highlightArea: { x: 25, y: 15, width: 50, height: 6 }, feedback: 'Perfeito! A playlist "As minhas favoritas" está pronta para receber músicas!' }] }, quizQuestions: [{ question: 'O que é uma playlist?', options: ['Um tipo de música', 'Uma lista personalizada de músicas', 'Um artista', 'Um género musical'], correctIndex: 1, explanation: 'Uma playlist é uma lista de músicas que crias e organizas como quiseres.' }] },
    { moduleSlug: 'spotify', slug: 'descobrir-musica', title: 'Descobrir Música Nova', description: 'O Spotify sugere-te músicas com base nos teus gostos.', estimatedTime: 5, sortOrder: 3, content: { sections: [{ type: 'text', content: 'O Spotify aprende os teus gostos musicais e sugere músicas novas. Quanto mais ouves, melhores são as sugestões!' }, { type: 'text', content: 'Na página **Início**, encontras playlists personalizadas como **"Descoberta Semanal"** (atualizada todas as segundas-feiras com músicas novas para ti).' }, { type: 'tip', content: 'Experimenta a playlist "Descoberta Semanal" — é feita especialmente para ti com base no que costumas ouvir!' }] }, simulation: { title: 'Descobre Música Nova', steps: [{ id: 1, instruction: 'Clica em **"Início"** no menu esquerdo.', targetId: 'home-button', highlightArea: { x: 2, y: 5, width: 15, height: 5 }, feedback: 'Boa! A página inicial mostra sugestões personalizadas.' }, { id: 2, instruction: 'Clica na playlist **"Descoberta Semanal"**.', targetId: 'discover-weekly', highlightArea: { x: 25, y: 30, width: 20, height: 25 }, feedback: 'Excelente! Esta playlist é atualizada todas as semanas com músicas novas para ti!' }] }, quizQuestions: [{ question: 'Com que frequência é atualizada a "Descoberta Semanal"?', options: ['Todos os dias', 'Todas as segundas-feiras', 'Uma vez por mês', 'Nunca'], correctIndex: 1, explanation: 'A Descoberta Semanal é atualizada todas as segundas-feiras com músicas novas baseadas nos teus gostos.' }] }
  );

  // ----- FERRAMENTAS IA -----
  lessons.push(
    { moduleSlug: 'ferramentas-ia', slug: 'o-que-e-ia', title: 'O que é a Inteligência Artificial?', description: 'Percebe o que é a IA e como te pode ajudar no dia a dia.', estimatedTime: 8, sortOrder: 1, content: { sections: [{ type: 'text', content: 'A **Inteligência Artificial** (IA) são programas de computador muito inteligentes que conseguem entender texto, responder a perguntas e ajudar-te com tarefas do dia a dia.' }, { type: 'text', content: 'Pensa na IA como um assistente muito paciente que sabe muito sobre muitos assuntos. Podes perguntar-lhe quase tudo!' }, { type: 'text', content: 'Existem vários assistentes de IA populares:\n• **ChatGPT** — feito pela OpenAI\n• **Gemini** — feito pela Google\n• **Abacus AI** — uma plataforma com vários modelos de IA' }, { type: 'tip', content: 'A IA é uma ferramenta — ajuda-te muito, mas verifica sempre informação importante com fontes oficiais.' }] }, simulation: { title: 'Experimenta a IA', steps: [{ id: 1, instruction: 'Clica na caixa de texto para escrever a tua pergunta.', targetId: 'ai-input', highlightArea: { x: 15, y: 75, width: 70, height: 8 }, feedback: 'Boa! Agora podes fazer uma pergunta ao assistente.' }, { id: 2, instruction: 'Escreve: **"Qual é a receita do pastel de nata?"** e pressiona Enter.', targetId: 'ai-send', highlightArea: { x: 85, y: 75, width: 8, height: 8 }, feedback: 'Excelente! A IA está a preparar a resposta. Vê como é detalhada e útil!' }] }, quizQuestions: [{ question: 'O que é a Inteligência Artificial?', options: ['Um robô físico', 'Programas de computador inteligentes que entendem e respondem a perguntas', 'Uma rede social', 'Um tipo de vírus'], correctIndex: 1, explanation: 'A IA são programas avançados que entendem linguagem humana e ajudam com várias tarefas.' }, { question: 'Deves confiar cegamente em tudo o que a IA diz?', options: ['Sim, está sempre certa', 'Não, verifica sempre informação importante', 'Depende do dia', 'Sim, se for o ChatGPT'], correctIndex: 1, explanation: 'A IA é muito útil, mas pode cometer erros. Verifica sempre informação importante.' }] },
    { moduleSlug: 'ferramentas-ia', slug: 'chatgpt-gemini', title: 'Usar o ChatGPT e Gemini', description: 'Aprende a fazer boas perguntas à IA.', estimatedTime: 8, sortOrder: 2, content: { sections: [{ type: 'text', content: 'Para usar o **ChatGPT**, visita chat.openai.com. Para o **Gemini**, visita gemini.google.com. Ambos funcionam da mesma forma: escreves uma pergunta e recebes uma resposta.' }, { type: 'text', content: 'Dicas para fazer boas perguntas:\n• Sê específica — "Dá-me uma receita fácil de bolo de chocolate" é melhor que "dá-me uma receita"\n• Dá contexto — "Estou a aprender Excel. Explica-me o que é uma fórmula de forma simples"\n• Pede para simplificar — "Explica como se eu tivesse 10 anos"' }, { type: 'tip', content: 'Podes pedir à IA para reescrever a resposta se não percebeste — "Podes explicar de forma mais simples?"' }] }, simulation: { title: 'Faz Perguntas à IA', steps: [{ id: 1, instruction: 'Escreve uma pergunta: **"O que é o Wi-Fi e para que serve?"**', targetId: 'ai-question', highlightArea: { x: 15, y: 75, width: 70, height: 8 }, feedback: 'Boa! Fizeste uma boa pergunta — clara e específica.' }, { id: 2, instruction: 'Lê a resposta e clica em **"Explica de forma mais simples"**.', targetId: 'simplify-button', highlightArea: { x: 15, y: 60, width: 25, height: 5 }, feedback: 'Excelente! A IA reformulou a resposta de forma mais fácil de entender.' }] }, quizQuestions: [{ question: 'Qual destas é a melhor pergunta para fazer à IA?', options: ['"receita"', '"Dá-me uma receita fácil de sopa de legumes para 4 pessoas"', '"comida"', '"coisas para comer"'], correctIndex: 1, explanation: 'Quanto mais específica for a pergunta, melhor será a resposta. Dá detalhes ao assistente!' }] },
    { moduleSlug: 'ferramentas-ia', slug: 'abacus-ai', title: 'Usar o Abacus AI', description: 'Descobre o Abacus AI como ferramenta versátil de IA.', estimatedTime: 7, sortOrder: 3, content: { sections: [{ type: 'text', content: 'O **Abacus AI** é uma plataforma que reúne vários modelos de IA num só lugar. Podes usá-lo para fazer perguntas, analisar documentos e muito mais.' }, { type: 'text', content: 'O Abacus AI tem uma vantagem: acede a múltiplos modelos de IA, escolhendo o melhor para cada pergunta. É como ter vários assistentes especializados.' }, { type: 'tip', content: 'O Abacus AI pode analisar ficheiros PDF e imagens — carrega um documento e faz perguntas sobre ele!' }] }, simulation: { title: 'Experimenta o Abacus AI', steps: [{ id: 1, instruction: 'Visita **abacus.ai** e clica em **"Começar"**.', targetId: 'start-abacus', highlightArea: { x: 35, y: 45, width: 30, height: 8 }, feedback: 'Boa! A interface do Abacus AI abriu.' }, { id: 2, instruction: 'Escreve uma pergunta na caixa de chat.', targetId: 'abacus-chat', highlightArea: { x: 15, y: 80, width: 70, height: 8 }, feedback: 'Excelente! O Abacus AI está a processar a tua pergunta com o melhor modelo disponível.' }] }, quizQuestions: [{ question: 'O que distingue o Abacus AI de outros assistentes?', options: ['É mais bonito', 'Acede a múltiplos modelos de IA', 'Só funciona em inglês', 'É mais caro'], correctIndex: 1, explanation: 'O Abacus AI tem acesso a vários modelos de IA, podendo escolher o melhor para cada tarefa.' }] }
  );

  // ----- SEGURANÇA ONLINE -----
  lessons.push(
    { moduleSlug: 'seguranca-online', slug: 'passwords-seguras', title: 'Passwords Seguras', description: 'Aprende a criar e gerir passwords fortes.', estimatedTime: 8, sortOrder: 1, content: { sections: [{ type: 'text', content: 'A **password** (ou palavra-passe) é a chave que protege as tuas contas online. Uma password fraca é como uma porta sem tranca.' }, { type: 'text', content: 'Regras de ouro para passwords:\n• Mínimo 12 caracteres\n• Mistura letras maiúsculas, minúsculas, números e símbolos\n• Nunca uses datas de nascimento, nomes de familiares ou "123456"\n• Usa passwords diferentes para cada conta' }, { type: 'tip', content: 'Uma boa técnica: pensa numa frase e transforma-a. "Gosto de café às 9 da manhã!" → "GdC@9dM!"' }] }, simulation: { title: 'Cria uma Password Forte', steps: [{ id: 1, instruction: 'Olha para estas passwords. Clica na que é **mais segura**.', targetId: 'strong-password', highlightArea: { x: 20, y: 40, width: 60, height: 30 }, feedback: 'Boa! Escolheste a password mais segura — tem letras, números e símbolos.' }, { id: 2, instruction: 'Agora escreve a tua própria password forte na caixa abaixo.', targetId: 'password-input', highlightArea: { x: 20, y: 70, width: 60, height: 8 }, feedback: 'Excelente! A tua password tem boa força. Lembra-te de nunca a partilhar com ninguém!' }] }, quizQuestions: [{ question: 'Qual destas é a password mais segura?', options: ['123456', 'password', 'maria1960', 'Mj#9kL!2pQw'], correctIndex: 3, explanation: 'Uma password segura tem letras maiúsculas e minúsculas, números e símbolos, sem palavras comuns.' }, { question: 'Deves usar a mesma password em todas as contas?', options: ['Sim, para não esquecer', 'Não, cada conta deve ter uma password diferente', 'Sim, se for forte', 'Depende do site'], correctIndex: 1, explanation: 'Usa passwords diferentes para cada conta. Se uma for descoberta, as outras ficam protegidas.' }] },
    { moduleSlug: 'seguranca-online', slug: 'reconhecer-fraudes', title: 'Reconhecer Fraudes', description: 'Aprende a identificar emails e sites falsos.', estimatedTime: 9, sortOrder: 2, content: { sections: [{ type: 'text', content: 'Na internet existem pessoas mal-intencionadas que tentam enganar-te para roubar dados pessoais ou dinheiro. Chama-se **phishing** quando fingem ser uma entidade de confiança.' }, { type: 'text', content: 'Sinais de alerta:\n• Emails com erros de português e tom urgente ("A sua conta será bloqueada!")\n• Links estranhos que não correspondem ao site oficial\n• Pedidos de dados pessoais, passwords ou códigos bancários\n• Ofertas demasiado boas para ser verdade' }, { type: 'tip', content: 'O teu banco NUNCA te vai pedir a password por email ou telefone. Se receberes algo assim, é fraude!' }] }, simulation: { title: 'Identifica o Email Falso', steps: [{ id: 1, instruction: 'Lê os dois emails abaixo. Clica no que é **falso/fraudulento**.', targetId: 'fake-email', highlightArea: { x: 50, y: 20, width: 45, height: 40 }, feedback: 'Boa! Identificaste o email falso! Repara nos sinais: tom urgente, erros e link suspeito.' }, { id: 2, instruction: 'Clica em **"Reportar como spam"** para marcar o email falso.', targetId: 'report-spam', highlightArea: { x: 70, y: 65, width: 20, height: 5 }, feedback: 'Excelente! Reportar spam ajuda a proteger-te e a outros utilizadores.' }] }, quizQuestions: [{ question: 'O que é phishing?', options: ['Um tipo de pesca', 'Uma técnica de fraude que finge ser uma entidade de confiança', 'Um programa do computador', 'Uma forma de proteger o email'], correctIndex: 1, explanation: 'Phishing é uma fraude onde criminosos fingem ser bancos, lojas ou serviços para roubar os teus dados.' }, { question: 'O banco pode pedir-te a password por email?', options: ['Sim, se for urgente', 'Não, nunca', 'Só por telefone', 'Sim, uma vez por ano'], correctIndex: 1, explanation: 'O teu banco NUNCA te vai pedir a password por email, SMS ou telefone. É sempre fraude!' }] },
    { moduleSlug: 'seguranca-online', slug: 'banca-online', title: 'Banca Online Segura', description: 'Usa o homebanking com segurança.', estimatedTime: 8, sortOrder: 3, content: { sections: [{ type: 'text', content: 'O **homebanking** permite-te consultar o saldo, fazer transferências e pagar contas sem ir ao banco. É seguro se seguires algumas regras.' }, { type: 'text', content: 'Regras de segurança:\n• Acede sempre pelo site oficial do banco (escreve o endereço tu)\n• Verifica que o endereço começa com **https://** e tem o cadeado 🔒\n• Nunca acedas ao banco por links recebidos por email\n• Fecha sempre a sessão quando acabares\n• Não uses computadores públicos para o banco' }, { type: 'tip', content: 'Guarda o endereço do teu banco nos favoritos do Chrome. Assim acedes sempre ao site correto sem risco de errar.' }] }, simulation: { title: 'Acede ao Banco com Segurança', steps: [{ id: 1, instruction: 'Verifica o endereço. Clica no site que tem **https://** e o cadeado 🔒.', targetId: 'secure-url', highlightArea: { x: 15, y: 5, width: 70, height: 6 }, feedback: 'Boa! O endereço tem https e o cadeado — é seguro!' }, { id: 2, instruction: 'Depois de usar o banco, clica em **"Sair"** para terminar a sessão.', targetId: 'logout-button', highlightArea: { x: 85, y: 5, width: 10, height: 5 }, feedback: 'Excelente! Sempre que terminares, fecha a sessão. É uma regra de ouro!' }] }, quizQuestions: [{ question: 'O que deves verificar antes de fazer login no banco online?', options: ['A cor do site', 'Que o endereço tem https:// e o cadeado', 'O tamanho do logótipo', 'Se o site tem imagens bonitas'], correctIndex: 1, explanation: 'Verifica sempre que o endereço começa com https:// e tem o ícone do cadeado.' }, { question: 'Deves aceder ao banco por links recebidos por email?', options: ['Sim, é mais rápido', 'Não, escreve sempre o endereço tu ou usa os favoritos', 'Sim, se vier do banco', 'Depende do email'], correctIndex: 1, explanation: 'Nunca acedas ao banco por links de email. Escreve sempre o endereço tu ou usa os favoritos.' }] }
  );

  // Insert all lessons
  for (const lesson of lessons) {
    const moduleId = moduleMap[lesson.moduleSlug];
    if (!moduleId) {
      console.warn(`Module not found for slug: ${lesson.moduleSlug}`);
      continue;
    }
    await prisma.lesson.upsert({
      where: { moduleId_slug: { moduleId, slug: lesson.slug } },
      update: {
        title: lesson.title,
        description: lesson.description,
        estimatedTime: lesson.estimatedTime,
        sortOrder: lesson.sortOrder,
        content: lesson.content,
        simulation: lesson.simulation,
        quizQuestions: lesson.quizQuestions,
      },
      create: {
        moduleId,
        slug: lesson.slug,
        title: lesson.title,
        description: lesson.description,
        estimatedTime: lesson.estimatedTime,
        sortOrder: lesson.sortOrder,
        content: lesson.content,
        simulation: lesson.simulation,
        quizQuestions: lesson.quizQuestions,
      },
    });
  }

  // ===== GLOSSARY =====
  const glossaryTerms = [
    { term: 'Browser', definition: 'Navegador de internet — aplicação para visitar websites, como o Google Chrome.', category: 'Internet' },
    { term: 'Download', definition: 'Transferir um ficheiro da internet para o computador.', category: 'Internet' },
    { term: 'Upload', definition: 'Enviar um ficheiro do computador para a internet.', category: 'Internet' },
    { term: 'URL', definition: 'Endereço de um website, como www.google.pt.', category: 'Internet' },
    { term: 'Email', definition: 'Correio eletrónico — forma de enviar e receber mensagens pela internet.', category: 'Comunicação' },
    { term: 'Spam', definition: 'Emails indesejados, geralmente publicidade ou fraudes.', category: 'Segurança' },
    { term: 'Password', definition: 'Palavra-passe secreta que protege as tuas contas online.', category: 'Segurança' },
    { term: 'Wi-Fi', definition: 'Ligação à internet sem fios. Permite ligar o computador à internet sem cabos.', category: 'Internet' },
    { term: 'Cloud', definition: 'Armazenamento na "nuvem" — os teus ficheiros ficam guardados na internet e podes aceder de qualquer dispositivo.', category: 'Tecnologia' },
    { term: 'App', definition: 'Aplicação — um programa ou software que instalas no computador ou telemóvel.', category: 'Tecnologia' },
    { term: 'Backup', definition: 'Cópia de segurança dos teus ficheiros, para o caso de perderes os originais.', category: 'Segurança' },
    { term: 'Ficheiro', definition: 'Qualquer documento guardado no computador: texto, foto, música, vídeo, etc.', category: 'Windows' },
    { term: 'Pasta', definition: 'Local onde organizas e guardas ficheiros, como uma gaveta digital.', category: 'Windows' },
    { term: 'Ícone', definition: 'Pequena imagem que representa uma aplicação ou ficheiro no ecrã.', category: 'Windows' },
    { term: 'Separador (Tab)', definition: 'Cada "página" aberta no navegador. Permite ter vários sites abertos ao mesmo tempo.', category: 'Internet' },
    { term: 'Link', definition: 'Texto ou imagem clicável que te leva para outra página ou site.', category: 'Internet' },
    { term: 'PDF', definition: 'Formato de documento que mantém o aspeto original em qualquer computador. Ideal para partilhar.', category: 'Documentos' },
    { term: 'Phishing', definition: 'Fraude online que tenta enganar-te para roubar dados pessoais, fingindo ser uma entidade de confiança.', category: 'Segurança' },
    { term: 'Homebanking', definition: 'Serviço do banco que permite gerir a conta pela internet sem ir ao balcão.', category: 'Segurança' },
    { term: 'Streaming', definition: 'Ver ou ouvir conteúdo (vídeos, músicas) em direto pela internet, sem precisar de descarregar.', category: 'Tecnologia' },
    { term: 'Playlist', definition: 'Lista de músicas organizada por ti ou sugerida por uma aplicação como o Spotify.', category: 'Tecnologia' },
    { term: 'Feed', definition: 'Fluxo de publicações que aparece na página principal de redes sociais como Facebook ou Instagram.', category: 'Redes Sociais' },
    { term: 'Story', definition: 'Publicação temporária (desaparece em 24h) no Instagram ou Facebook.', category: 'Redes Sociais' },
    { term: 'Hashtag', definition: 'Palavra precedida de # usada para categorizar publicações nas redes sociais.', category: 'Redes Sociais' },
    { term: 'Inteligência Artificial (IA)', definition: 'Programas de computador avançados que entendem linguagem humana e ajudam com tarefas diversas.', category: 'Tecnologia' },
    { term: 'Scanner', definition: 'Função da impressora que transforma documentos em papel em ficheiros digitais.', category: 'Impressora' },
    { term: 'Fórmula (Excel)', definition: 'Instrução que começa com = e faz cálculos automáticos numa folha de cálculo.', category: 'Documentos' },
    { term: 'Célula (Excel)', definition: 'Cada caixa individual numa folha de cálculo, identificada por letra da coluna e número da linha (ex: A1).', category: 'Documentos' },
    { term: 'Favorito (Bookmark)', definition: 'Atalho guardado no navegador para aceder rapidamente a um site.', category: 'Internet' },
    { term: 'Notificação', definition: 'Aviso que aparece no ecrã sobre mensagens, atualizações ou eventos.', category: 'Tecnologia' },
    { term: 'Atualização', definition: 'Nova versão de uma aplicação ou sistema que corrige problemas e adiciona funcionalidades.', category: 'Tecnologia' },
  ];

  for (const term of glossaryTerms) {
    await prisma.glossaryTerm.upsert({
      where: { term: term.term },
      update: term,
      create: term,
    });
  }

  console.log(`Seeded ${modules.length} modules, ${lessons.length} lessons, ${glossaryTerms.length} glossary terms`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
