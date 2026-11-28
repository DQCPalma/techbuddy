import type { SimHelpLink, SimScenario } from '../types';

const HELP_GOOGLE: SimHelpLink = { kind: 'article', label: 'Centro de Ajuda da Google', url: 'https://support.google.com/?hl=pt' };
const HELP_MS: SimHelpLink = { kind: 'article', label: 'Suporte da Microsoft', url: 'https://support.microsoft.com/pt-pt/' };
const HELP_APPLE: SimHelpLink = { kind: 'article', label: 'Suporte Apple oficial', url: 'https://support.apple.com/pt-pt' };
const HELP_META: SimHelpLink = { kind: 'article', label: 'Centro de Ajuda da Meta / Facebook', url: 'https://pt-pt.facebook.com/help/' };
const HELP_AMAZON: SimHelpLink = { kind: 'article', label: 'Ajuda da Amazon', url: 'https://www.amazon.es/gp/help/customer/display.html?nodeId=G508510' };

export const bigTech: SimScenario[] = [
  {
    id: 'bt-1', app: 'big-tech', difficulty: 1,
    title: 'Identificar o browser da Google',
    goal: 'Filtra por Browsers e escolhe o navegador oficial da Google.',
    help: [HELP_GOOGLE],
    steps: [
      { instruction: 'Clica na categoria **Browsers**.', hint: 'Na fila "Filtrar por tipo de serviço".', target: 'cat:browser', action: 'click', success: 'Estás a ver os 3 principais browsers.' },
      { instruction: 'Escolhe o navegador da Google: **Google Chrome**.', hint: 'O cartão com o logótipo do Chrome.', target: 'pick:svc_chrome', action: 'click', success: 'Certo! O Chrome é da Google.' },
    ],
  },
  {
    id: 'bt-2', app: 'big-tech', difficulty: 1,
    title: 'Identificar o browser da Microsoft',
    goal: 'Descobre qual é o navegador oficial que vem no Windows 11.',
    help: [HELP_MS],
    steps: [
      { instruction: 'Clica em **Browsers**.', hint: 'Na fila de categorias.', target: 'cat:browser', action: 'click', success: 'Browsers filtrados.' },
      { instruction: 'Escolhe **Microsoft Edge**.', hint: 'Cartão com a etiqueta Microsoft.', target: 'pick:svc_edge', action: 'click', success: 'Certo! O Edge é o browser oficial da Microsoft.' },
    ],
  },
  {
    id: 'bt-3', app: 'big-tech', difficulty: 1,
    title: 'Identificar o browser da Apple',
    goal: 'Descobre qual é o navegador usado no iPhone, iPad e Mac.',
    help: [HELP_APPLE],
    steps: [
      { instruction: 'Clica em **Apple** na fila das empresas.', hint: 'Botão "Apple" no topo.', target: 'company:apple', action: 'click', success: 'Serviços da Apple à vista.' },
      { instruction: 'Escolhe o navegador **Safari**.', hint: 'Cartão "Safari".', target: 'pick:svc_safari', action: 'click', success: 'Certo! O Safari é o browser da Apple.' },
    ],
  },
  {
    id: 'bt-4', app: 'big-tech', difficulty: 1,
    title: 'Comparar serviços de Email (Gmail vs Outlook)',
    goal: 'Filtra por Email e identifica o email da Google e o da Microsoft.',
    help: [HELP_GOOGLE, HELP_MS],
    steps: [
      { instruction: 'Clica na categoria **Email**.', hint: 'Na fila de categorias.', target: 'cat:email', action: 'click', success: 'Serviços de email filtrados.' },
      { instruction: 'Seleciona o email da Google (**Gmail**).', hint: 'Cartão do Gmail.', target: 'pick:svc_gmail', action: 'click', success: 'Gmail é da Google.' },
      { instruction: 'Agora seleciona o email da Microsoft (**Outlook**).', hint: 'Cartão do Outlook.', target: 'pick:svc_outlook', action: 'click', success: 'Perfeito! Gmail (Google) e Outlook (Microsoft).' },
    ],
  },
  {
    id: 'bt-5', app: 'big-tech', difficulty: 1,
    title: 'Quem é dona do Facebook, Instagram e WhatsApp?',
    goal: 'Explora a Meta e identifica o WhatsApp.',
    help: [HELP_META],
    steps: [
      { instruction: 'Clica em **Meta** na fila das empresas.', hint: 'Botão "Meta" no topo.', target: 'company:meta', action: 'click', success: 'Apps da Meta à vista.' },
      { instruction: 'Seleciona o **WhatsApp**.', hint: 'Cartão verde do WhatsApp.', target: 'pick:svc_whatsapp', action: 'click', success: 'Certo! A Meta é dona do Facebook, Instagram e WhatsApp.' },
    ],
  },
  {
    id: 'bt-6', app: 'big-tech', difficulty: 2,
    title: 'Comparar as Nuvens (OneDrive e Google Drive)',
    goal: 'Filtra por Nuvem e compara o armazenamento da Microsoft e da Google.',
    help: [HELP_MS, HELP_GOOGLE],
    steps: [
      { instruction: 'Clica na categoria **Nuvem**.', hint: 'Ícone da nuvem.', target: 'cat:cloud', action: 'click', success: 'Serviços de nuvem à vista.' },
      { instruction: 'Seleciona a nuvem da Microsoft: **OneDrive**.', hint: 'Cartão OneDrive.', target: 'pick:svc_onedrive', action: 'click', success: 'OneDrive é da Microsoft.' },
      { instruction: 'Seleciona a nuvem da Google: **Google Drive**.', hint: 'Cartão Google Drive.', target: 'pick:svc_gdrive', action: 'click', success: 'Já distingues as principais nuvens!' },
    ],
  },
  {
    id: 'bt-7', app: 'big-tech', difficulty: 2,
    title: 'O que faz a NVIDIA?',
    goal: 'Descobre o papel fundamental da NVIDIA na Inteligência Artificial.',
    help: [HELP_GOOGLE],
    steps: [
      { instruction: 'Clica em **NVIDIA** na fila das empresas.', hint: 'Último botão no topo.', target: 'company:nvidia', action: 'click', success: 'A ver a NVIDIA.' },
      { instruction: 'Seleciona **GPUs NVIDIA (Chips de IA)**.', hint: 'O cartão da NVIDIA.', target: 'pick:svc_gpu', action: 'click', success: 'Certo! A NVIDIA fabrica os chips que dão poder à IA.' },
    ],
  },
  {
    id: 'bt-8', app: 'big-tech', difficulty: 2,
    title: 'A nuvem empresarial da Amazon (AWS)',
    goal: 'Descobre que a Amazon, além da loja online, tem a maior nuvem empresarial do mundo.',
    help: [HELP_AMAZON],
    steps: [
      { instruction: 'Clica em **Amazon** no topo.', hint: 'Botão "Amazon".', target: 'company:amazon', action: 'click', success: 'Serviços da Amazon visíveis.' },
      { instruction: 'Seleciona **AWS (Amazon Web Services)**.', hint: 'Cartão AWS.', target: 'pick:svc_aws', action: 'click', success: 'Certo! A AWS aloja milhares de sites e apps.' },
    ],
  },
  {
    id: 'bt-9', app: 'big-tech', difficulty: 2,
    title: 'Comparar Motores de Pesquisa (Google vs Bing)',
    goal: 'Filtra por Pesquisa e identifica os dois grandes motores de pesquisa.',
    help: [HELP_GOOGLE, HELP_MS],
    steps: [
      { instruction: 'Clica na categoria **Pesquisa**.', hint: 'Ícone da lupa.', target: 'cat:search', action: 'click', success: 'Motores de pesquisa filtrados.' },
      { instruction: 'Seleciona **Pesquisa Google**.', hint: 'Cartão da Google.', target: 'pick:svc_gsearch', action: 'click', success: 'Pesquisa Google.' },
      { instruction: 'Seleciona **Microsoft Bing**.', hint: 'Cartão da Microsoft.', target: 'pick:svc_bing', action: 'click', success: 'Já conheces os principais motores de pesquisa!' },
    ],
  },
  {
    id: 'bt-10', app: 'big-tech', difficulty: 3,
    title: 'Comparar Assistentes de IA (Gemini vs Copilot)',
    goal: 'Filtra por IA e Chips e identifica os assistentes da Google e da Microsoft.',
    help: [HELP_GOOGLE, HELP_MS],
    steps: [
      { instruction: 'Clica em **IA e Chips**.', hint: 'Última categoria.', target: 'cat:ai', action: 'click', success: 'IA e Chips filtrados.' },
      { instruction: 'Seleciona **Google Gemini**.', hint: 'Assistente da Google.', target: 'pick:svc_gemini', action: 'click', success: 'Gemini é da Google.' },
      { instruction: 'Seleciona **Microsoft Copilot**.', hint: 'Assistente da Microsoft.', target: 'pick:svc_copilot', action: 'click', success: 'Excelente comparação!' },
    ],
  },
  {
    id: 'bt-11', app: 'big-tech', difficulty: 3,
    title: 'Ecossistema completo da Apple',
    goal: 'Identifica a nuvem, o email e o browser de quem usa iPhone e Mac.',
    help: [HELP_APPLE],
    steps: [
      { instruction: 'Filtra pela empresa **Apple**.', hint: 'Botão "Apple".', target: 'company:apple', action: 'click', success: 'Apple selecionada.' },
      { instruction: 'Seleciona a nuvem da Apple: **iCloud Drive**.', hint: 'Cartão iCloud Drive.', target: 'pick:svc_icloud', action: 'click', success: 'iCloud Drive.' },
      { instruction: 'Seleciona o email da Apple: **iCloud Mail**.', hint: 'Cartão iCloud Mail.', target: 'pick:svc_icloud_mail', action: 'click', success: 'iCloud Mail.' },
      { instruction: 'Seleciona o browser da Apple: **Safari**.', hint: 'Cartão Safari.', target: 'pick:svc_safari', action: 'click', success: 'Dominas o ecossistema Apple!' },
    ],
  },
  {
    id: 'bt-12', app: 'big-tech', difficulty: 3,
    title: 'Ecossistema completo da Microsoft',
    goal: 'Identifica o browser, o email, a nuvem e a IA da Microsoft.',
    help: [HELP_MS],
    steps: [
      { instruction: 'Filtra por **Microsoft**.', hint: 'Botão "Microsoft".', target: 'company:microsoft', action: 'click', success: 'Microsoft selecionada.' },
      { instruction: 'Seleciona **Microsoft Edge**.', hint: 'Browser da Microsoft.', target: 'pick:svc_edge', action: 'click', success: 'Edge.' },
      { instruction: 'Seleciona **Outlook**.', hint: 'Email da Microsoft.', target: 'pick:svc_outlook', action: 'click', success: 'Outlook.' },
      { instruction: 'Seleciona **OneDrive**.', hint: 'Nuvem da Microsoft.', target: 'pick:svc_onedrive', action: 'click', success: 'OneDrive.' },
      { instruction: 'Seleciona **Microsoft Copilot**.', hint: 'IA da Microsoft.', target: 'pick:svc_copilot', action: 'click', success: 'Ecossistema Microsoft completo!' },
    ],
  },
  {
    id: 'bt-13', app: 'big-tech', difficulty: 3,
    title: 'Ecossistema completo da Google',
    goal: 'Identifica o YouTube, o Gmail, o Chrome e o Gemini na mesma empresa.',
    help: [HELP_GOOGLE],
    steps: [
      { instruction: 'Filtra por **Google**.', hint: 'Botão "Google".', target: 'company:google', action: 'click', success: 'Google selecionada.' },
      { instruction: 'Seleciona **YouTube**.', hint: 'Vídeos da Google.', target: 'pick:svc_youtube', action: 'click', success: 'YouTube.' },
      { instruction: 'Seleciona **Gmail**.', hint: 'Email da Google.', target: 'pick:svc_gmail', action: 'click', success: 'Gmail.' },
      { instruction: 'Seleciona **Google Chrome**.', hint: 'Browser da Google.', target: 'pick:svc_chrome', action: 'click', success: 'Chrome.' },
      { instruction: 'Seleciona **Google Gemini**.', hint: 'IA da Google.', target: 'pick:svc_gemini', action: 'click', success: 'Ecossistema Google dominado!' },
    ],
  },
  {
    id: 'bt-14', app: 'big-tech', difficulty: 3,
    title: 'Comparar as 4 grandes Nuvens do mercado',
    goal: 'Filtra por Nuvem e identifica OneDrive, Google Drive, iCloud Drive e AWS.',
    help: [HELP_MS, HELP_GOOGLE, HELP_APPLE, HELP_AMAZON],
    steps: [
      { instruction: 'Clica em **Nuvem**.', hint: 'Categoria Nuvem.', target: 'cat:cloud', action: 'click', success: 'As 4 nuvens à vista.' },
      { instruction: 'Seleciona **OneDrive** (Microsoft).', hint: 'Cartão OneDrive.', target: 'pick:svc_onedrive', action: 'click', success: 'OneDrive.' },
      { instruction: 'Seleciona **Google Drive** (Google).', hint: 'Cartão Google Drive.', target: 'pick:svc_gdrive', action: 'click', success: 'Google Drive.' },
      { instruction: 'Seleciona **iCloud Drive** (Apple).', hint: 'Cartão iCloud Drive.', target: 'pick:svc_icloud', action: 'click', success: 'iCloud Drive.' },
      { instruction: 'Seleciona **AWS** (Amazon).', hint: 'Cartão AWS.', target: 'pick:svc_aws', action: 'click', success: 'Conheces todas as grandes nuvens!' },
    ],
  },
  {
    id: 'bt-15', app: 'big-tech', difficulty: 3,
    title: 'Desafio final Big Tech: Redes, IA e Compras',
    goal: 'Identifica a dona do Instagram, a fabricante dos chips de IA e a maior loja online.',
    help: [HELP_META, HELP_AMAZON],
    steps: [
      { instruction: 'Filtra por **Meta** e seleciona **Instagram**.', hint: 'Primeiro clica em Meta.', target: 'company:meta', action: 'click', success: 'Meta selecionada.' },
      { instruction: 'Clica em **Instagram**.', hint: 'Cartão do Instagram.', target: 'pick:svc_instagram', action: 'click', success: 'Instagram é da Meta.' },
      { instruction: 'Filtra por **NVIDIA**.', hint: 'Botão NVIDIA no topo.', target: 'company:nvidia', action: 'click', success: 'NVIDIA selecionada.' },
      { instruction: 'Seleciona **GPUs NVIDIA (Chips de IA)**.', hint: 'Cartão da NVIDIA.', target: 'pick:svc_gpu', action: 'click', success: 'Chips de IA da NVIDIA.' },
      { instruction: 'Filtra por **Amazon**.', hint: 'Botão Amazon no topo.', target: 'company:amazon', action: 'click', success: 'Amazon selecionada.' },
      { instruction: 'Seleciona **Amazon Prime / Loja**.', hint: 'Cartão Amazon Prime.', target: 'pick:svc_prime', action: 'click', success: 'Parabéns! Dominas o mapa completo das Big Tech!' },
    ],
  },
];
