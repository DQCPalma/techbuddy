import type { SimScenario } from './types';
import { chrome } from './data/chrome';
import { word } from './data/word';
import { excel } from './data/excel';
import { keep } from './data/keep';
import { printer } from './data/printer';
import { facebook } from './data/facebook';
import { instagram } from './data/instagram';
import { store } from './data/store';
import { spotify } from './data/spotify';
import { ai } from './data/ai';
import { security } from './data/security';

// ---------------------------------------------------------------------------
// OUTLOOK — 10 cenários reais, do mais básico ao mais difícil.
// ---------------------------------------------------------------------------
const outlook: SimScenario[] = [
  {
    id: 'ol-1', app: 'outlook', difficulty: 1,
    title: 'Ler um email',
    goal: 'A Maria Fernanda enviou-te uma mensagem. Abre-a e lê o que ela diz.',
    steps: [
      { instruction: 'Clica no email de **Maria Fernanda** com o assunto *Almoço de domingo*.', hint: 'Está na lista do meio. É a linha onde diz "Maria Fernanda".', target: 'email:e2', action: 'click', success: 'Boa! Abriste o email e já consegues ler a mensagem toda do lado direito.' },
      { instruction: 'Depois de leres, volta à **Caixa de entrada** para veres as outras mensagens.', hint: 'A Caixa de entrada é o primeiro botão na coluna da esquerda.', target: 'folder:inbox', action: 'click', success: 'Perfeito! Voltaste à Caixa de entrada.' },
    ],
  },
  {
    id: 'ol-2', app: 'outlook', difficulty: 1,
    title: 'Responder a um email',
    goal: 'Responde à Maria Fernanda a confirmar que vais ao almoço.',
    steps: [
      { instruction: 'Primeiro abre o email de **Maria Fernanda**.', hint: 'Clica na linha "Maria Fernanda" na lista do meio.', target: 'email:e2', action: 'click', success: 'Email aberto.' },
      { instruction: 'Agora clica no botão **Responder**.', hint: 'Está em cima da mensagem, com uma seta para a esquerda.', target: 'btn:reply', action: 'click', success: 'Abriu-se a janela de resposta, já com o destinatário preenchido.' },
      { instruction: 'Escreve a tua resposta, por exemplo: **Sim, confirmo! Lá estarei.**', hint: 'Clica na caixa grande de texto e escreve a frase.', target: 'field:body', action: 'type', expectText: 'sim', success: 'Mensagem escrita.' },
      { instruction: 'Clica em **Enviar** para a resposta seguir.', hint: 'Botão azul "Enviar" no fundo da janela.', target: 'btn:send', action: 'click', success: 'Resposta enviada para a Maria Fernanda!' },
    ],
  },
  {
    id: 'ol-3', app: 'outlook', difficulty: 2,
    title: 'Escrever um email novo',
    goal: 'Envia um email novo à tua amiga Fernanda a dar os bons dias.',
    steps: [
      { instruction: 'Clica no botão **Novo email**.', hint: 'Está no canto superior esquerdo, com um sinal +.', target: 'btn:newmail', action: 'click', success: 'Abriu-se uma janela para escrever o email.' },
      { instruction: 'No campo **Para**, escreve: **fernanda.sousa@gmail.com**', hint: 'É a primeira linha da janela, onde diz "Para".', target: 'field:to', action: 'type', expectText: 'fernanda', success: 'Destinatário preenchido.' },
      { instruction: 'No campo **Assunto**, escreve: **Bom dia**', hint: 'A linha a seguir ao "Para".', target: 'field:subject', action: 'type', expectText: 'bom dia', success: 'Assunto preenchido.' },
      { instruction: 'Na mensagem, escreve: **Bom dia, Fernanda! Como estás?**', hint: 'A caixa grande de texto por baixo do assunto.', target: 'field:body', action: 'type', expectText: 'bom dia', success: 'Mensagem escrita.' },
      { instruction: 'Clica em **Enviar**.', hint: 'Botão azul no fundo da janela.', target: 'btn:send', action: 'click', success: 'O teu email foi enviado!' },
    ],
  },
  {
    id: 'ol-4', app: 'outlook', difficulty: 2,
    title: 'Criar uma pasta',
    goal: 'Cria uma pasta chamada "Família" para arrumares os emails importantes.',
    steps: [
      { instruction: 'Clica em **Nova pasta** na coluna da esquerda.', hint: 'Está em cima, por cima da Caixa de entrada.', target: 'btn:newfolder', action: 'click', success: 'Apareceu uma caixa para dar o nome à pasta.' },
      { instruction: 'Escreve o nome da pasta: **Família**', hint: 'Escreve na caixinha que apareceu.', target: 'field:foldername', action: 'type', expectText: 'familia', success: 'Nome escrito.' },
      { instruction: 'Clica em **Criar pasta**.', hint: 'Botão azul por baixo da caixa do nome.', target: 'btn:createfolder', action: 'click', success: 'A pasta "Família" foi criada!' },
    ],
  },
  {
    id: 'ol-5', app: 'outlook', difficulty: 2,
    title: 'Arrumar um email numa pasta',
    goal: 'Move o email da Maria Fernanda para a pasta "Família".',
    data: { folders: [{ id: 'cf_familia', name: 'Família' }] },
    steps: [
      { instruction: 'Abre o email de **Maria Fernanda**.', hint: 'Clica na linha dela na lista do meio.', target: 'email:e2', action: 'click', success: 'Email aberto.' },
      { instruction: 'Clica no botão **Mover**.', hint: 'Está em cima da mensagem, com uma seta para uma pasta.', target: 'btn:move', action: 'click', success: 'Apareceu a lista de pastas para onde podes mover.' },
      { instruction: 'Escolhe a pasta **Família**.', hint: 'Clica em "Família" na lista que apareceu.', target: 'moveto:cf_familia', action: 'click', success: 'O email ficou arrumado na pasta Família!' },
    ],
  },
  {
    id: 'ol-6', app: 'outlook', difficulty: 1,
    title: 'Sinalizar um email importante',
    goal: 'Põe uma bandeira no email do banco para não te esqueceres dele.',
    steps: [
      { instruction: 'Abre o email do **Banco Millennium**.', hint: 'É a linha "Banco Millennium" na lista.', target: 'email:e1', action: 'click', success: 'Email aberto.' },
      { instruction: 'Clica em **Sinalizar** para marcar com uma bandeira.', hint: 'Botão com uma bandeira, em cima da mensagem.', target: 'btn:flag', action: 'click', success: 'O email ficou sinalizado com uma bandeira vermelha!' },
    ],
  },
  {
    id: 'ol-7', app: 'outlook', difficulty: 2,
    title: 'Apagar um email',
    goal: 'A publicidade da Netflix não interessa. Apaga esse email.',
    steps: [
      { instruction: 'Abre o email da **Netflix**.', hint: 'É a linha "Netflix" na lista do meio.', target: 'email:e4', action: 'click', success: 'Email aberto.' },
      { instruction: 'Clica em **Eliminar** para o apagar.', hint: 'Botão com um caixote do lixo, em cima da mensagem.', target: 'btn:delete', action: 'click', success: 'O email foi para o Lixo. Caixa de entrada mais arrumada!' },
    ],
  },
  {
    id: 'ol-8', app: 'outlook', difficulty: 2,
    title: 'Procurar um email',
    goal: 'Encontra depressa o email do banco usando a procura.',
    steps: [
      { instruction: 'Na barra **Procurar** (em cima), escreve: **banco**', hint: 'A caixa onde diz "Procurar", no topo.', target: 'search', action: 'type', expectText: 'banco', success: 'A lista mostrou só os emails com "banco".' },
      { instruction: 'Agora abre o email do **Banco Millennium** que apareceu.', hint: 'Clica na linha que ficou na lista.', target: 'email:e1', action: 'click', success: 'Encontraste e abriste o email!' },
    ],
  },
  {
    id: 'ol-9', app: 'outlook', difficulty: 3,
    title: 'Reencaminhar um email',
    goal: 'Reencaminha o aviso da farmácia à Maria Fernanda.',
    steps: [
      { instruction: 'Abre o email da **Farmácia Central**.', hint: 'É a linha "Farmácia Central" na lista.', target: 'email:e3', action: 'click', success: 'Email aberto.' },
      { instruction: 'Clica em **Reencaminhar**.', hint: 'Botão com uma seta para a direita, em cima da mensagem.', target: 'btn:forward', action: 'click', success: 'Abriu a janela para reencaminhar.' },
      { instruction: 'No campo **Para**, escreve: **fernanda.sousa@gmail.com**', hint: 'A primeira linha da janela.', target: 'field:to', action: 'type', expectText: 'fernanda', success: 'Destinatário preenchido.' },
      { instruction: 'Clica em **Enviar**.', hint: 'Botão azul no fundo.', target: 'btn:send', action: 'click', success: 'Email reencaminhado com sucesso!' },
    ],
  },
  {
    id: 'ol-10', app: 'outlook', difficulty: 3,
    title: 'Marcar uma consulta no calendário',
    goal: 'Vais marcar a tua consulta médica no dia 7 no calendário.',
    steps: [
      { instruction: 'Clica no ícone do **Calendário** (em cima, à direita da procura).', hint: 'O ícone parece uma folha de calendário.', target: 'nav:calendar', action: 'click', success: 'Mudaste para o calendário.' },
      { instruction: 'Clica em **Novo evento**.', hint: 'Botão azul no canto, com um +.', target: 'btn:newevent', action: 'click', success: 'Abriu a janela para marcar o evento.' },
      { instruction: 'No **Título**, escreve: **Consulta médica**', hint: 'A primeira caixa da janela.', target: 'field:eventtitle', action: 'type', expectText: 'consulta', success: 'Título preenchido.' },
      { instruction: 'No campo **Dia**, escreve: **7**', hint: 'A caixa por baixo do título.', target: 'field:eventdate', action: 'type', expectText: '7', success: 'Dia preenchido.' },
      { instruction: 'Clica em **Guardar evento**.', hint: 'Botão azul no fundo da janela.', target: 'btn:saveevent', action: 'click', success: 'A consulta ficou marcada no calendário no dia 7!' },
    ],
  },
];

// ---------------------------------------------------------------------------
// WINDOWS / EXPLORADOR DE FICHEIROS — 10 cenários reais.
// ---------------------------------------------------------------------------
const explorer: SimScenario[] = [
  {
    id: 'ex-1', app: 'explorer', difficulty: 1,
    title: 'Abrir uma pasta',
    goal: 'Abre a pasta "Fotos dos netos" para veres o que está lá dentro.',
    steps: [
      { instruction: 'Faz **duplo clique** na pasta **Fotos dos netos** (clica duas vezes seguidas).', hint: 'As pastas abrem-se com dois cliques rápidos, um a seguir ao outro.', target: 'item:f_netos', action: 'dblclick', success: 'Entraste na pasta!' },
      { instruction: 'Para voltar atrás, clica em **Imagens** na barra da esquerda.', hint: '"Imagens" está na lista do lado esquerdo, em Acesso rápido.', target: 'loc:pictures', action: 'click', success: 'Voltaste à pasta Imagens.' },
    ],
  },
  {
    id: 'ex-2', app: 'explorer', difficulty: 1,
    title: 'Navegar entre pastas',
    goal: 'Aprende a saltar entre as tuas pastas usando a barra da esquerda.',
    steps: [
      { instruction: 'Clica em **Documentos** na barra da esquerda.', hint: 'Está na lista do lado esquerdo, com o nome "Documentos".', target: 'loc:documents', action: 'click', success: 'Estás agora nos Documentos.' },
      { instruction: 'Agora clica em **Transferências**.', hint: 'Também na barra da esquerda, mais abaixo.', target: 'loc:downloads', action: 'click', success: 'Estás nas Transferências.' },
      { instruction: 'Volta a **Imagens**.', hint: 'Primeiro ou segundo item da barra da esquerda.', target: 'loc:pictures', action: 'click', success: 'Boa! Já sabes navegar entre as pastas.' },
    ],
  },
  {
    id: 'ex-3', app: 'explorer', difficulty: 1,
    title: 'Selecionar ficheiros',
    goal: 'Aprende a selecionar (escolher) um ficheiro com um clique.',
    steps: [
      { instruction: 'Clica uma vez na foto **praia.jpg** para a selecionar.', hint: 'Um clique só fica azul (selecionado). Dois cliques abririam.', target: 'item:img_praia', action: 'click', success: 'A foto ficou selecionada (azul).' },
      { instruction: 'Agora seleciona a foto **jardim.jpg**.', hint: 'Clica uma vez em cima de "jardim.jpg".', target: 'item:img_jardim', action: 'click', success: 'Mudaste a seleção para a outra foto.' },
    ],
  },
  {
    id: 'ex-4', app: 'explorer', difficulty: 2,
    title: 'Criar uma pasta nova',
    goal: 'Cria uma pasta nova chamada "Viagens" para organizares fotos.',
    steps: [
      { instruction: 'Clica em **Nova pasta** na barra de cima.', hint: 'Primeiro botão da barra de ferramentas, com uma pasta e um +.', target: 'btn:newfolder', action: 'click', success: 'Apareceu uma pasta nova à espera do nome.' },
      { instruction: 'Escreve o nome: **Viagens**', hint: 'Escreve na caixinha por baixo da pasta nova.', target: 'field:foldername', action: 'type', expectText: 'viagens', success: 'Nome escrito.' },
      { instruction: 'Clica em **Criar** para terminar.', hint: 'Botão azul pequeno por baixo do nome.', target: 'btn:createfolder', action: 'click', success: 'A pasta "Viagens" foi criada!' },
    ],
  },
  {
    id: 'ex-5', app: 'explorer', difficulty: 2,
    title: 'Mudar o nome a um ficheiro',
    goal: 'Dá um nome melhor à foto "praia.jpg".',
    steps: [
      { instruction: 'Clica uma vez na foto **praia.jpg** para a selecionar.', hint: 'Um clique só, para ficar azul.', target: 'item:img_praia', action: 'click', success: 'Foto selecionada.' },
      { instruction: 'Clica em **Mudar o nome** na barra de cima.', hint: 'Botão com um lápis.', target: 'btn:rename', action: 'click', success: 'O nome ficou editável.' },
      { instruction: 'Escreve o novo nome: **ferias praia.jpg**', hint: 'Apaga o que está e escreve o novo nome.', target: 'field:rename', action: 'type', expectText: 'ferias', success: 'O nome da foto foi alterado!' },
    ],
  },
  {
    id: 'ex-6', app: 'explorer', difficulty: 2,
    title: 'Apagar um ficheiro',
    goal: 'A foto "jardim.jpg" está repetida. Apaga-a.',
    steps: [
      { instruction: 'Clica uma vez na foto **jardim.jpg** para a selecionar.', hint: 'Um clique só.', target: 'item:img_jardim', action: 'click', success: 'Foto selecionada.' },
      { instruction: 'Clica em **Eliminar** na barra de cima.', hint: 'Botão vermelho com um caixote do lixo.', target: 'btn:delete', action: 'click', success: 'A foto foi apagada.' },
    ],
  },
  {
    id: 'ex-7', app: 'explorer', difficulty: 2,
    title: 'Copiar e colar um ficheiro',
    goal: 'Faz uma cópia de segurança do ficheiro "Receitas.docx".',
    data: { startLocation: 'documents' },
    steps: [
      { instruction: 'Clica uma vez em **Receitas.docx** para o selecionar.', hint: 'Estás nos Documentos. Clica uma vez no ficheiro.', target: 'item:doc_receitas', action: 'click', success: 'Ficheiro selecionado.' },
      { instruction: 'Clica em **Copiar** na barra de cima.', hint: 'Botão com duas folhas.', target: 'btn:copy', action: 'click', success: 'Ficheiro copiado.' },
      { instruction: 'Agora clica em **Colar** para criar a cópia.', hint: 'Botão com uma prancheta.', target: 'btn:paste', action: 'click', success: 'Ficou uma cópia do ficheiro!' },
    ],
  },
  {
    id: 'ex-8', app: 'explorer', difficulty: 3,
    title: 'Copiar uma foto para outra pasta',
    goal: 'Copia a foto "praia.jpg" das Imagens para os Documentos.',
    steps: [
      { instruction: 'Clica uma vez na foto **praia.jpg** para a selecionar.', hint: 'Estás nas Imagens. Um clique só.', target: 'item:img_praia', action: 'click', success: 'Foto selecionada.' },
      { instruction: 'Clica em **Copiar**.', hint: 'Botão com duas folhas, na barra de cima.', target: 'btn:copy', action: 'click', success: 'Foto copiada.' },
      { instruction: 'Vai aos **Documentos** (barra da esquerda).', hint: 'Clica em "Documentos" à esquerda.', target: 'loc:documents', action: 'click', success: 'Estás nos Documentos.' },
      { instruction: 'Clica em **Colar** para pôr aqui a cópia.', hint: 'Botão com uma prancheta.', target: 'btn:paste', action: 'click', success: 'A foto foi copiada para os Documentos!' },
    ],
  },
  {
    id: 'ex-9', app: 'explorer', difficulty: 3,
    title: 'Arrumar um ficheiro dentro de uma pasta',
    goal: 'Guarda a "Carta.docx" dentro da pasta "Família".',
    data: { startLocation: 'documents' },
    steps: [
      { instruction: 'Clica uma vez em **Carta.docx** para a selecionar.', hint: 'Estás nos Documentos. Um clique só.', target: 'item:doc_carta', action: 'click', success: 'Ficheiro selecionado.' },
      { instruction: 'Clica em **Copiar**.', hint: 'Botão com duas folhas.', target: 'btn:copy', action: 'click', success: 'Ficheiro copiado.' },
      { instruction: 'Faz **duplo clique** na pasta **Família** para a abrir.', hint: 'Dois cliques seguidos na pasta Família.', target: 'item:f_familia', action: 'dblclick', success: 'Entraste na pasta Família.' },
      { instruction: 'Clica em **Colar** para guardar a carta aqui dentro.', hint: 'Botão com uma prancheta.', target: 'btn:paste', action: 'click', success: 'A carta ficou guardada dentro da pasta Família!' },
    ],
  },
  {
    id: 'ex-10', app: 'explorer', difficulty: 3,
    title: 'Mudar o nome a uma pasta',
    goal: 'Dá um nome mais claro à pasta "Férias 2026".',
    steps: [
      { instruction: 'Clica uma vez na pasta **Férias 2026** para a selecionar.', hint: 'Um clique só. Dois cliques abririam a pasta.', target: 'item:f_ferias', action: 'click', success: 'Pasta selecionada.' },
      { instruction: 'Clica em **Mudar o nome** na barra de cima.', hint: 'Botão com um lápis.', target: 'btn:rename', action: 'click', success: 'O nome ficou editável.' },
      { instruction: 'Escreve o novo nome: **Ferias Algarve 2026**', hint: 'Apaga o que está e escreve o novo nome.', target: 'field:rename', action: 'type', expectText: 'algarve', success: 'A pasta mudou de nome!' },
    ],
  },
];

const BY_MODULE: Record<string, SimScenario[]> = {
  outlook,
  'windows-11': explorer,
  'google-chrome': chrome,
  word,
  excel,
  'google-keep': keep,
  impressora: printer,
  facebook,
  instagram,
  'microsoft-store': store,
  spotify,
  'ferramentas-ia': ai,
  'seguranca-online': security,
};

export function getScenarios(moduleSlug: string): SimScenario[] {
  return BY_MODULE[moduleSlug] ?? [];
}

export function hasScenarios(moduleSlug: string): boolean {
  return (BY_MODULE[moduleSlug]?.length ?? 0) > 0;
}
