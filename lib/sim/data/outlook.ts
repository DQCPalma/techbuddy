import type { SimScenario } from '../types';

const HELP_OUTLOOK = { label: 'Ajuda do Outlook (Microsoft)', url: 'https://support.microsoft.com/pt-pt/outlook/', kind: 'article' as const };
const HELP_FOLDERS = { label: 'Trabalhar com pastas no Outlook', url: 'https://support.microsoft.com/pt-pt/outlook/working-with-message-folders-in-outlook-com', kind: 'article' as const };
const HELP_SEARCH = { label: 'Procurar no Outlook', url: 'https://support.microsoft.com/pt-pt/outlook/search-mail-and-people-in-outlook-com', kind: 'article' as const };
const HELP_FLAG = { label: 'Sinalizar mensagens de e-mail', url: 'https://support.microsoft.com/pt-pt/outlook/flag-email-messages-for-follow-up', kind: 'article' as const };

export const outlook: SimScenario[] = [
  {
    id: 'ol-1', app: 'outlook', difficulty: 1,
    title: 'Ler um email',
    goal: 'A Maria Fernanda enviou-te uma mensagem. Abre-a e lê o que ela diz.',
    help: [HELP_OUTLOOK],
    steps: [
      { instruction: 'Clica no email de **Maria Fernanda** com o assunto *Almoço de domingo*.', hint: 'Está na lista do meio. É a linha onde diz "Maria Fernanda".', target: 'email:e2', action: 'click', success: 'Boa! Abriste o email e já consegues ler a mensagem toda do lado direito.' },
      { instruction: 'Depois de leres, volta à **Caixa de entrada** para veres as outras mensagens.', hint: 'A Caixa de entrada é o primeiro botão na coluna da esquerda.', target: 'folder:inbox', action: 'click', success: 'Perfeito! Voltaste à Caixa de entrada.' },
    ],
  },
  {
    id: 'ol-2', app: 'outlook', difficulty: 1,
    title: 'Responder a um email',
    goal: 'Responde à Maria Fernanda a confirmar que vais ao almoço.',
    help: [HELP_OUTLOOK],
    steps: [
      { instruction: 'Primeiro abre o email de **Maria Fernanda**.', hint: 'Clica na linha "Maria Fernanda" na lista do meio.', target: 'email:e2', action: 'click', success: 'Email aberto.' },
      { instruction: 'Agora clica no botão **Responder**.', hint: 'Está em cima da mensagem, com uma seta para a esquerda.', target: 'btn:reply', action: 'click', success: 'Abriu-se o painel de resposta, já com o destinatário preenchido.' },
      { instruction: 'Escreve a tua resposta, por exemplo: **Sim, confirmo! Lá estarei.**', hint: 'Clica na caixa grande de texto e escreve a frase.', target: 'field:body', action: 'type', expectText: 'sim', success: 'Mensagem escrita.' },
      { instruction: 'Clica em **Enviar** para a resposta seguir.', hint: 'O botão azul "Enviar" no topo do painel da mensagem.', target: 'btn:send', action: 'click', success: 'Resposta enviada para a Maria Fernanda!' },
    ],
  },
  {
    id: 'ol-3', app: 'outlook', difficulty: 2,
    title: 'Escrever um email novo',
    goal: 'Envia um email novo à tua amiga Fernanda a dar os bons dias.',
    help: [HELP_OUTLOOK],
    steps: [
      { instruction: 'Clica no botão **Novo e-mail**.', hint: 'Está no topo esquerdo, com um sinal +.', target: 'btn:newmail', action: 'click', success: 'Abriu-se o painel para escrever o email.' },
      { instruction: 'No campo **Para**, escreve: **fernanda.sousa@gmail.com**', hint: 'É a primeira linha do painel, onde diz "Para".', target: 'field:to', action: 'type', expectText: 'fernanda.sousa@gmail.com', success: 'Endereço escrito.' },
      { instruction: 'Carrega na tecla **Enter** para confirmar o destinatário.', hint: 'A tecla Enter (ou Return) confirma o endereço de email no campo Para.', target: 'field:to', action: 'key', key: 'Enter', success: 'Destinatário confirmado.' },
      { instruction: 'No campo **Assunto**, escreve: **Bom dia**', hint: 'A linha a seguir ao "Para".', target: 'field:subject', action: 'type', expectText: 'bom dia', success: 'Assunto preenchido.' },
      { instruction: 'Na mensagem, escreve: **Bom dia, Fernanda! Como estás?**', hint: 'A caixa grande de texto por baixo do assunto.', target: 'field:body', action: 'type', expectText: 'bom dia', success: 'Mensagem escrita.' },
      { instruction: 'Clica em **Enviar**.', hint: 'O botão azul "Enviar" no topo do painel.', target: 'btn:send', action: 'click', success: 'O teu email foi enviado!' },
    ],
  },
  {
    id: 'ol-4', app: 'outlook', difficulty: 2,
    title: 'Criar uma pasta',
    goal: 'Cria uma pasta chamada "Família" para arrumares os emails importantes.',
    help: [HELP_FOLDERS],
    steps: [
      { instruction: 'Clica com o **botão direito** do rato no teu endereço de email, no topo da coluna das pastas.', hint: 'É a primeira linha da coluna da esquerda, por cima de "Caixa de entrada". Usa o botão direito do rato.', target: 'account:mail', action: 'rightclick', success: 'Abriu-se o menu da conta.' },
      { instruction: 'Clica em **Criar nova pasta**.', hint: 'A opção que apareceu no menu.', target: 'btn:newfolder', action: 'click', success: 'Apareceu uma caixa para dares o nome à pasta.' },
      { instruction: 'Escreve o nome da pasta: **Família**', hint: 'Escreve na caixa "Nome da pasta" na coluna da esquerda.', target: 'field:foldername', action: 'type', expectText: 'familia', success: 'Nome escrito.' },
      { instruction: 'Carrega na tecla **Enter** para criar a pasta.', hint: 'No Outlook, carregar em Enter confirma e cria a pasta.', target: 'field:foldername', action: 'key', key: 'Enter', success: 'A pasta "Família" foi criada!' },
    ],
  },
  {
    id: 'ol-5', app: 'outlook', difficulty: 2,
    title: 'Arrumar um email numa pasta',
    goal: 'Move o email da Maria Fernanda para a pasta "Família".',
    help: [HELP_FOLDERS],
    data: { folders: [{ id: 'cf_familia', name: 'Família' }] },
    steps: [
      { instruction: 'Abre o email de **Maria Fernanda**.', hint: 'Clica na linha dela na lista do meio.', target: 'email:e2', action: 'click', success: 'Email aberto.' },
      { instruction: 'Clica no botão **Mover**.', hint: 'Está em cima da mensagem, com um ícone de pasta.', target: 'btn:move', action: 'click', success: 'Apareceu a lista de pastas para onde podes mover.' },
      { instruction: 'Escolhe a pasta **Família**.', hint: 'Clica em "Família" na lista que apareceu.', target: 'moveto:cf_familia', action: 'click', success: 'O email ficou arrumado na pasta Família!' },
    ],
  },
  {
    id: 'ol-6', app: 'outlook', difficulty: 1,
    title: 'Sinalizar um email importante',
    goal: 'Põe uma bandeira no email do banco para não te esqueceres dele.',
    help: [HELP_FLAG],
    steps: [
      { instruction: 'Abre o email do **Banco Millennium**.', hint: 'É a linha "Banco Millennium" na lista.', target: 'email:e1', action: 'click', success: 'Email aberto.' },
      { instruction: 'Clica em **Sinalizar** para marcar com uma bandeira.', hint: 'Botão com uma bandeira, em cima da mensagem.', target: 'btn:flag', action: 'click', success: 'O email ficou sinalizado com uma bandeira vermelha!' },
    ],
  },
  {
    id: 'ol-7', app: 'outlook', difficulty: 2,
    title: 'Apagar um email',
    goal: 'A publicidade da Netflix não interessa. Apaga esse email.',
    help: [HELP_OUTLOOK],
    steps: [
      { instruction: 'Abre o email da **Netflix**.', hint: 'É a linha "Netflix" na lista do meio.', target: 'email:e4', action: 'click', success: 'Email aberto.' },
      { instruction: 'Clica em **Eliminar** para o apagar.', hint: 'Botão com um caixote do lixo, em cima da mensagem.', target: 'btn:delete', action: 'click', success: 'O email foi para Itens Eliminados. Caixa de entrada mais arrumada!' },
    ],
  },
  {
    id: 'ol-8', app: 'outlook', difficulty: 2,
    title: 'Procurar um email',
    goal: 'Encontra depressa o email do banco usando a procura.',
    help: [HELP_SEARCH],
    steps: [
      { instruction: 'Na barra **Procurar** (em cima), escreve: **banco**', hint: 'A caixa com a lupa no topo direito.', target: 'search', action: 'type', expectText: 'banco', success: 'Palavra escrita na procura.' },
      { instruction: 'Carrega na tecla **Enter** para pesquisar.', hint: 'Carrega em Enter para mostrar os resultados.', target: 'search', action: 'key', key: 'Enter', success: 'A lista mostrou só os emails com "banco".' },
      { instruction: 'Agora abre o email do **Banco Millennium** que apareceu.', hint: 'Clica na linha que ficou na lista.', target: 'email:e1', action: 'click', success: 'Encontraste e abriste o email!' },
    ],
  },
  {
    id: 'ol-9', app: 'outlook', difficulty: 3,
    title: 'Reencaminhar um email',
    goal: 'Reencaminha o aviso da farmácia à Maria Fernanda.',
    help: [HELP_OUTLOOK],
    steps: [
      { instruction: 'Abre o email da **Farmácia Central**.', hint: 'É a linha "Farmácia Central" na lista.', target: 'email:e3', action: 'click', success: 'Email aberto.' },
      { instruction: 'Clica em **Reencaminhar**.', hint: 'Botão com uma seta para a direita, em cima da mensagem.', target: 'btn:forward', action: 'click', success: 'Abriu o painel para reencaminhar.' },
      { instruction: 'No campo **Para**, escreve: **fernanda.sousa@gmail.com**', hint: 'A primeira linha do painel.', target: 'field:to', action: 'type', expectText: 'fernanda.sousa@gmail.com', success: 'Endereço escrito.' },
      { instruction: 'Carrega na tecla **Enter** para confirmar o destinatário.', hint: 'A tecla Enter confirma o endereço no campo Para.', target: 'field:to', action: 'key', key: 'Enter', success: 'Destinatário confirmado.' },
      { instruction: 'Clica em **Enviar**.', hint: 'Botão azul "Enviar" no topo do painel.', target: 'btn:send', action: 'click', success: 'Email reencaminhado com sucesso!' },
    ],
  },
  {
    id: 'ol-10', app: 'outlook', difficulty: 3,
    title: 'Marcar uma consulta no calendário',
    goal: 'Vais marcar a tua consulta médica no dia 7 no calendário.',
    help: [HELP_OUTLOOK],
    steps: [
      { instruction: 'Clica no ícone do **Calendário** na barra estreita à esquerda.', hint: 'Fica na margem esquerda do Outlook, logo por baixo do ícone de Correio.', target: 'nav:calendar', action: 'click', success: 'Mudaste para o calendário.' },
      { instruction: 'Clica em **Novo evento**.', hint: 'Botão azul no canto superior direito, com um +.', target: 'btn:newevent', action: 'click', success: 'Abriu a janela para marcar o evento.' },
      { instruction: 'No **Título**, escreve: **Consulta médica**', hint: 'A primeira caixa da janela.', target: 'field:eventtitle', action: 'type', expectText: 'consulta', success: 'Título preenchido.' },
      { instruction: 'Em **Data de início**, escreve: **07/11/2026**', hint: 'A caixa por baixo do título.', target: 'field:eventdate', action: 'type', expectText: '7', success: 'Data preenchida.' },
      { instruction: 'Clica em **Guardar**.', hint: 'Botão azul no fundo da janela.', target: 'btn:saveevent', action: 'click', success: 'A consulta ficou marcada no calendário no dia 7!' },
    ],
  },
];
