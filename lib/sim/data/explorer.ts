import type { SimHelpLink, SimScenario } from '../types';

// Windows 11 — File Explorer ("Explorador de Ficheiros").
// Every step uses the same gesture as on a real PC. See docs/SIMULATIONS.md.

const HELP_EXPLORER: SimHelpLink = {
  label: 'Explorador de Ficheiros no Windows (Microsoft)',
  url: 'https://support.microsoft.com/pt-pt/windows/explorador-de-ficheiros-no-windows-ef370130-1cca-9dc5-e0df-2f7416fe1cb1',
  kind: 'article',
};
const HELP_SHORTCUTS: SimHelpLink = {
  label: 'Atalhos do teclado no Windows (Microsoft)',
  url: 'https://support.microsoft.com/pt-pt/windows/atalhos-de-teclado-no-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec',
  kind: 'article',
};

export const explorer: SimScenario[] = [
  {
    id: 'ex-1', app: 'explorer', difficulty: 1,
    title: 'Abrir uma pasta e voltar atrás',
    goal: 'Abre a pasta "Fotos dos netos" para veres o que está lá dentro, e depois volta atrás.',
    help: [HELP_EXPLORER],
    steps: [
      { instruction: 'Faz **duplo clique** na pasta **Fotos dos netos** (dois cliques rápidos com o botão esquerdo).', hint: 'As pastas são os ícones amarelos. Aponta para "Fotos dos netos" e clica duas vezes seguidas, sem mexer o rato.', target: 'item:f_netos', action: 'dblclick', success: 'Entraste na pasta! Repara que o nome dela aparece no separador, lá em cima.' },
      { instruction: 'Para voltar à pasta anterior, clica na **seta para a esquerda** (Retroceder), no canto superior esquerdo.', hint: 'É a primeira seta da linha do endereço, por baixo do separador.', target: 'nav:back', action: 'click', success: 'Voltaste às Imagens. A seta ← funciona como o "voltar atrás" do navegador.' },
    ],
  },
  {
    id: 'ex-2', app: 'explorer', difficulty: 1,
    title: 'Ir para as pastas principais',
    goal: 'Usa o painel do lado esquerdo para saltar entre as tuas pastas principais.',
    help: [HELP_EXPLORER],
    steps: [
      { instruction: 'No painel da esquerda, clica em **Documentos**.', hint: 'O painel da esquerda tem a lista de pastas com um pionés: Ambiente de Trabalho, Transferências, Documentos...', target: 'nav:documents', action: 'click', success: 'Estás nos Documentos. Aqui os ficheiros aparecem numa lista com detalhes.' },
      { instruction: 'Agora clica em **Transferências**: é onde ficam os ficheiros que tiras da internet.', hint: 'Também no painel da esquerda, logo abaixo do Ambiente de Trabalho.', target: 'nav:downloads', action: 'click', success: 'Estás nas Transferências.' },
      { instruction: 'Volta às **Imagens**.', hint: 'No painel da esquerda, abaixo de Documentos.', target: 'nav:pictures', action: 'click', success: 'Boa! Já sabes andar entre as pastas principais.' },
    ],
  },
  {
    id: 'ex-3', app: 'explorer', difficulty: 1,
    title: 'Selecionar um ficheiro',
    goal: 'Aprende a diferença entre selecionar (um clique) e abrir (dois cliques).',
    help: [HELP_EXPLORER],
    steps: [
      { instruction: 'Clica **uma vez** na foto **praia.jpg** para a selecionar.', hint: 'Um clique só. O ficheiro fica com fundo azul claro: está selecionado.', target: 'item:img_praia', action: 'click', success: 'A foto ficou selecionada (fundo azul). Em baixo, à esquerda, aparece "1 item selecionado".' },
      { instruction: 'Agora seleciona a foto **jardim.jpg**, também com um clique.', hint: 'Ao selecionar outra, a primeira deixa de estar selecionada.', target: 'item:img_jardim', action: 'click', success: 'Mudaste a seleção. Selecionar é o primeiro passo para copiar, mudar o nome ou apagar.' },
    ],
  },
  {
    id: 'ex-4', app: 'explorer', difficulty: 2,
    title: 'Criar uma pasta nova',
    goal: 'Cria uma pasta chamada "Viagens" dentro das Imagens.',
    help: [HELP_EXPLORER],
    steps: [
      { instruction: 'Clica com o **botão direito** do rato num **espaço vazio** da pasta (onde não há ficheiros).', hint: 'Aponta para a zona branca por baixo ou ao lado das fotos e carrega no botão do lado direito do rato.', target: 'background', action: 'rightclick', success: 'Abriu-se o menu de opções.' },
      { instruction: 'Aponta para **Novo** e, no menu que se abre ao lado, clica em **Pasta**.', hint: '"Novo" tem uma seta ›. Ao passar o rato por cima abre-se outro menu, onde a primeira opção é "Pasta".', target: 'ctx:new/folder', action: 'click', success: 'Apareceu uma pasta com o nome "Nova pasta" já selecionado, pronto a ser substituído.' },
      { instruction: 'Escreve o nome **Viagens** (o texto azul é substituído pelo que escreveres).', hint: 'Não precisas de apagar nada: começa logo a escrever.', target: 'field:rename', action: 'type', expectText: 'viagens', success: 'Nome escrito.' },
      { instruction: 'Carrega na tecla **Enter** para confirmar.', hint: 'A tecla Enter é a tecla grande à direita das letras, às vezes com uma seta ↵.', target: 'field:rename', action: 'key', key: 'Enter', success: 'A pasta "Viagens" foi criada!' },
    ],
  },
  {
    id: 'ex-5', app: 'explorer', difficulty: 2,
    title: 'Mudar o nome a um ficheiro',
    goal: 'Dá um nome mais claro à foto "praia.jpg": "ferias na praia".',
    help: [HELP_EXPLORER],
    steps: [
      { instruction: 'Clica com o **botão direito** do rato na foto **praia.jpg**.', hint: 'Aponta para a foto e carrega no botão do lado direito do rato.', target: 'item:img_praia', action: 'rightclick', success: 'Abriu-se o menu com as opções para esta foto.' },
      { instruction: 'No topo do menu há uma fila de ícones. Clica no ícone **Mudar o nome** (o 3.º, uma caixa com um cursor de texto).', hint: 'Se deixares o rato parado em cima de um ícone, aparece o nome dele. Os ícones são: Cortar, Copiar, Mudar o nome, Partilhar, Eliminar.', target: 'ctx:rename', action: 'click', success: 'O nome ficou editável. Repara que o ".jpg" não ficou selecionado: assim não o estragas.' },
      { instruction: 'Escreve o novo nome: **ferias na praia**', hint: 'Começa logo a escrever: o texto selecionado é substituído.', target: 'field:rename', action: 'type', expectText: 'ferias', success: 'Nome escrito.' },
      { instruction: 'Carrega em **Enter** para confirmar.', hint: 'A tecla grande à direita das letras.', target: 'field:rename', action: 'key', key: 'Enter', success: 'A foto mudou de nome!' },
    ],
  },
  {
    id: 'ex-6', app: 'explorer', difficulty: 2,
    title: 'Apagar um ficheiro',
    goal: 'A foto "jardim.jpg" já não te interessa. Envia-a para a Reciclagem.',
    help: [HELP_EXPLORER],
    steps: [
      { instruction: 'Clica com o **botão direito** do rato na foto **jardim.jpg**.', hint: 'Aponta para a foto e carrega no botão do lado direito do rato.', target: 'item:img_jardim', action: 'rightclick', success: 'Abriu-se o menu.' },
      { instruction: 'Clica no ícone **Eliminar** (o caixote do lixo, o último da fila de ícones no topo do menu).', hint: 'É o ícone mais à direita da primeira fila do menu.', target: 'ctx:delete', action: 'click', success: 'A foto foi para a Reciclagem. Se te enganares, ainda a podes recuperar de lá.' },
    ],
  },
  {
    id: 'ex-7', app: 'explorer', difficulty: 2,
    title: 'Fazer uma cópia de um ficheiro',
    goal: 'Faz uma cópia de segurança do ficheiro "Receitas.docx" na mesma pasta.',
    data: { startLocation: 'documents' },
    help: [HELP_EXPLORER],
    steps: [
      { instruction: 'Clica com o **botão direito** no ficheiro **Receitas.docx**.', hint: 'Estás nos Documentos. É o ficheiro com o ícone azul do Word.', target: 'item:doc_receitas', action: 'rightclick', success: 'Abriu-se o menu.' },
      { instruction: 'Clica no ícone **Copiar** (duas folhas, o 2.º da fila de ícones).', hint: 'Fila de cima do menu: Cortar, Copiar, ...', target: 'ctx:copy', action: 'click', success: 'O ficheiro foi copiado. Ainda não vês nada: está guardado na "memória" à espera de ser colado.' },
      { instruction: 'Agora clica com o **botão direito** num **espaço vazio** da pasta.', hint: 'Por baixo da lista de ficheiros há espaço branco.', target: 'background', action: 'rightclick', success: 'Abriu-se o menu.' },
      { instruction: 'Clica no ícone **Colar** (uma prancheta), no topo do menu.', hint: 'É o ícone da prancheta com uma folha.', target: 'ctx:paste', action: 'click', success: 'Apareceu "Receitas - Cópia.docx". Tens agora duas versões do ficheiro!' },
    ],
  },
  {
    id: 'ex-8', app: 'explorer', difficulty: 3,
    title: 'Copiar uma foto para outra pasta (com o teclado)',
    goal: 'Copia a foto "praia.jpg" das Imagens para os Documentos, usando os atalhos Ctrl+C e Ctrl+V.',
    help: [HELP_SHORTCUTS, HELP_EXPLORER],
    steps: [
      { instruction: 'Clica **uma vez** na foto **praia.jpg** para a selecionar.', hint: 'Um clique só: fica com fundo azul.', target: 'item:img_praia', action: 'click', success: 'Foto selecionada.' },
      { instruction: 'Carrega ao mesmo tempo em **Ctrl** e **C** (Ctrl+C) para copiar.', hint: 'Mantém a tecla Ctrl (canto inferior esquerdo do teclado) carregada e carrega uma vez no C.', target: 'window', action: 'key', key: 'Ctrl+C', success: 'Foto copiada.' },
      { instruction: 'No painel da esquerda, clica em **Documentos**.', hint: 'A lista de pastas à esquerda.', target: 'nav:documents', action: 'click', success: 'Estás nos Documentos.' },
      { instruction: 'Carrega em **Ctrl+V** para colar a foto aqui.', hint: 'Mantém o Ctrl carregado e carrega uma vez no V.', target: 'window', action: 'key', key: 'Ctrl+V', success: 'A foto foi copiada para os Documentos! O original continua nas Imagens.' },
    ],
  },
  {
    id: 'ex-9', app: 'explorer', difficulty: 3,
    title: 'Arrumar um ficheiro dentro de uma pasta',
    goal: 'Guarda a "Carta.docx" dentro da pasta "Família", arrastando-a com o rato.',
    data: { startLocation: 'documents' },
    help: [HELP_EXPLORER],
    steps: [
      { instruction: '**Arrasta** a **Carta.docx** para cima da pasta **Família**: carrega no ficheiro com o botão esquerdo, mantém carregado, leva-o até à pasta e larga.', hint: 'Não largues o botão a meio do caminho. Quando estiveres em cima da pasta Família, larga.', target: 'item:doc_carta', action: 'drag', dropTarget: 'item:f_familia', success: 'A carta foi movida para dentro da pasta Família.' },
      { instruction: 'Confirma: faz **duplo clique** na pasta **Família** para a abrir.', hint: 'Dois cliques rápidos na pasta amarela "Família".', target: 'item:f_familia', action: 'dblclick', success: 'Lá está a Carta.docx, bem arrumada!' },
    ],
  },
  {
    id: 'ex-10', app: 'explorer', difficulty: 3,
    title: 'Mudar o nome a uma pasta com a tecla F2',
    goal: 'Dá um nome mais claro à pasta "Férias 2026" usando o atalho F2.',
    help: [HELP_SHORTCUTS],
    steps: [
      { instruction: 'Clica **uma vez** na pasta **Férias 2026** para a selecionar.', hint: 'Um clique só. Dois cliques abririam a pasta.', target: 'item:f_ferias', action: 'click', success: 'Pasta selecionada.' },
      { instruction: 'Carrega na tecla **F2**, na fila de cima do teclado.', hint: 'As teclas F1, F2, F3... estão na fila mais alta do teclado. F2 serve para mudar o nome.', target: 'window', action: 'key', key: 'F2', success: 'O nome ficou editável.' },
      { instruction: 'Escreve: **Ferias Algarve 2026**', hint: 'Começa logo a escrever: substitui o nome antigo.', target: 'field:rename', action: 'type', expectText: 'algarve', success: 'Nome escrito.' },
      { instruction: 'Carrega em **Enter** para confirmar.', hint: 'A tecla grande à direita das letras.', target: 'field:rename', action: 'key', key: 'Enter', success: 'A pasta mudou de nome!' },
    ],
  },
];
