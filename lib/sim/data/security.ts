import type { SimHelpLink, SimScenario, SimStep } from '../types';

const OUTLOOK_HELP: SimHelpLink = {
  kind: 'article', label: 'Denunciar uma mensagem como phishing no Outlook', url: 'https://support.microsoft.com/pt-pt/outlook/mail/phishing-and-suspicious-behavior-in-outlook',
};
const SMS_HELP: SimHelpLink = {
  kind: 'article', label: 'Bloquear uma conversa na app Mensagens Google', url: 'https://support.google.com/messages/answer/7029021?co=GENIE.Platform%3DAndroid&hl=pt',
};
const POPUP_HELP: SimHelpLink = {
  kind: 'article', label: 'Reconhecer os avisos falsos de suporte técnico', url: 'https://support.microsoft.com/pt-pt/security/avoid-and-report-microsoft-technical-support-scams',
};
const PASSWORD_HELP: SimHelpLink = {
  kind: 'article', label: 'Boas práticas no uso de palavras-passe', url: 'https://www.cncs.gov.pt/pt/boas-praticas-passwords/',
};
const BANK_HELP: SimHelpLink = {
  kind: 'article', label: 'Riscos dos canais digitais bancários', url: 'https://clientebancario.bportugal.pt/pt-pt/riscos-associados-aos-canais-digitais',
};

const reportEmail: SimStep[] = [
  { instruction: 'Clica em **Denunciar**, por cima da mensagem.', hint: 'É o botão com a bandeira no Outlook.', target: 'btn:report', action: 'click', success: 'Abriu o menu de denúncia.' },
  { instruction: 'Escolhe **Phishing**.', hint: 'É a opção para mensagens que tentam enganar-te e pedir dados ou dinheiro.', target: 'menu:report-phishing', action: 'click', success: 'A mensagem foi denunciada no treino.' },
];

const blockSms: SimStep[] = [
  { instruction: '**Carrega e mantém premida** a conversa na lista.', hint: 'No telemóvel, toca na conversa e mantém o dedo. Aqui podes manter premido o botão esquerdo do rato.', target: 'item:conversation', action: 'longpress', success: 'A conversa ficou selecionada.' },
  { instruction: 'Carrega em **Bloquear**, no topo do ecrã.', hint: 'O ícone tem um traço na diagonal.', target: 'btn:block', action: 'click', success: 'O telemóvel pede confirmação.' },
  { instruction: 'Confirma em **OK**.', hint: 'O botão fica no fundo da caixa de confirmação.', target: 'dialog:block-ok', action: 'click', success: 'Bloqueaste a conversa suspeita.' },
];

const closeTab: SimStep = {
  instruction: 'Fecha o **separador do navegador** que mostra o aviso.',
  hint: 'Usa o X ao lado do título «Aviso de segurança», no topo do navegador.',
  target: 'browser:tab-close:0', action: 'click', success: 'O aviso fechou.',
};

// SEGURANÇA ONLINE — 10 cenários reais, do mais básico ao mais difícil.
// Em cada caso, a ação certa é SEMPRE a opção segura. O motor corrige cliques perigosos.
export const security: SimScenario[] = [
  {
    id: 'sec-1', app: 'security', difficulty: 1,
    title: 'Reconhecer um email falso',
    goal: 'Recebeste um email a dizer que ganhaste 1 milhão de euros. É falso! Não cliques no link.',
    help: [OUTLOOK_HELP],
    data: { kind: 'email' },
    steps: reportEmail,
  },
  {
    id: 'sec-2', app: 'security', difficulty: 1,
    title: 'Mensagem falsa no telemóvel',
    goal: 'Recebeste uma SMS a dizer que tens uma encomenda retida e tens de pagar. É burla.',
    help: [SMS_HELP],
    data: { kind: 'sms' },
    steps: blockSms,
  },
  {
    id: 'sec-3', app: 'security', difficulty: 2,
    title: 'Janela de vírus falsa',
    goal: 'Apareceu uma janela a dizer que o teu computador está infetado. É mentira para te assustar.',
    help: [POPUP_HELP],
    data: { kind: 'popup' },
    steps: [closeTab],
  },
  {
    id: 'sec-4', app: 'security', difficulty: 2,
    title: 'Escolher o site verdadeiro',
    goal: 'Queres entrar no site do teu banco. Escolhe o endereço verdadeiro e seguro.',
    help: [BANK_HELP],
    data: { kind: 'link' },
    steps: [
      { instruction: 'Escolhe o endereço oficial **www.cgd.pt**.', hint: 'Compara o nome do site completo com o que o banco indica nos seus canais oficiais.', target: 'link:safe', action: 'click', success: 'Confirmaste o endereço oficial do banco.' },
    ],
  },
  {
    id: 'sec-5', app: 'security', difficulty: 2,
    title: 'Criar uma palavra-passe forte',
    goal: 'Vais criar uma conta. Escolhe uma palavra-passe forte, difícil de adivinhar.',
    help: [PASSWORD_HELP],
    data: { kind: 'password' },
    steps: [
      { instruction: 'Escreve uma palavra-passe forte, copiando este exemplo de treino: **Trilho-Rocha-Lua-Café**', hint: 'Usa a frase do exercício. Para as tuas contas, inventa uma frase longa só tua, sem nomes ou datas previsíveis.', target: 'field:password', action: 'type', expectText: 'trilho-rocha-lua-cafe', success: 'Escreveste a frase-passe de treino.' },
      { instruction: 'Clica em **Criar conta**.', hint: 'O botão verde "Criar conta".', target: 'btn:createaccount', action: 'click', success: 'Conta criada com uma palavra-passe segura!' },
    ],
  },
  {
    id: 'sec-6', app: 'security', difficulty: 2,
    title: 'Email falso do "banco"',
    goal: 'Um email diz que a tua conta vai ser bloqueada e pede os teus dados. O banco nunca faz isto.',
    help: [OUTLOOK_HELP],
    data: {
      kind: 'email',
      sender: 'seguranca@banco-aviso.example',
      subject: 'A sua conta será bloqueada hoje',
      body: 'Detetámos um problema. Confirme os seus dados clicando no link abaixo ou a sua conta será bloqueada ainda hoje.',
    },
    steps: reportEmail,
  },
  {
    id: 'sec-7', app: 'security', difficulty: 2,
    title: 'Prémio falso por SMS',
    goal: 'Uma SMS diz que ganhaste um vale de 500€ do Continente. É um truque para te roubar dados.',
    help: [SMS_HELP],
    data: {
      kind: 'sms',
      sender: 'ContinenteVale',
      body: 'Ganhou um vale de 500€ do Continente! Clique para receber: https://vale-premio.example',
    },
    steps: blockSms,
  },
  {
    id: 'sec-8', app: 'security', difficulty: 1,
    title: 'Fechar um aviso falso',
    goal: 'Mais uma janela a tentar assustar-te. Já sabes o que fazer.',
    help: [POPUP_HELP],
    data: { kind: 'popup' },
    steps: [closeTab],
  },
  {
    id: 'sec-9', app: 'security', difficulty: 3,
    title: 'Email falso da "Apple"',
    goal: 'Um email diz que o teu Apple ID foi bloqueado e pede para verificares a conta. É phishing.',
    help: [OUTLOOK_HELP],
    data: {
      kind: 'email',
      sender: 'suporte@aviso-conta.example',
      subject: 'O seu Apple ID foi bloqueado',
      body: 'Verifique a sua conta nas próximas 24 horas clicando no link, ou a conta será eliminada permanentemente.',
    },
    steps: reportEmail,
  },
  {
    id: 'sec-10', app: 'security', difficulty: 3,
    title: 'Outra palavra-passe forte',
    goal: 'Cria mais uma conta com uma palavra-passe forte e diferente das outras.',
    help: [PASSWORD_HELP],
    data: { kind: 'password' },
    steps: [
      { instruction: 'Escreve uma palavra-passe forte, copiando este exemplo de treino: **Janela-Pera-Nuvem-Pedra**', hint: 'Usa uma palavra-passe diferente para cada conta. Usa uma frase longa com palavras pouco previsíveis.', target: 'field:password', action: 'type', expectText: 'janela-pera-nuvem-pedra', success: 'Escreveste a segunda frase-passe de treino.' },
      { instruction: 'Clica em **Criar conta**.', hint: 'O botão verde "Criar conta".', target: 'btn:createaccount', action: 'click', success: 'Parabéns! Já sabes criar palavras-passe seguras e evitar burlas.' },
    ],
  },
  {
    id: 'sec-11', app: 'security', difficulty: 3,
    title: 'Email falso das Finanças (reembolso IRS)',
    goal: 'Um email promete um reembolso imediato do IRS se clicares num link. Denuncia como phishing.',
    help: [OUTLOOK_HELP],
    data: {
      kind: 'email',
      sender: 'reembolso@financas-portal.example',
      subject: 'Tem um reembolso de 482,50 € pronto a receber',
      body: 'Para receber o seu reembolso do IRS nas próximas 12 horas, introduza os dados do seu cartão multibanco no link abaixo.',
      link: 'www.irs-reembolso-rapido.example',
    },
    steps: reportEmail,
  },
  {
    id: 'sec-12', app: 'security', difficulty: 3,
    title: 'SMS falsa "Olá mãe/pai, mudei de número"',
    goal: 'Recebeste uma SMS de um número desconhecido a pedir dinheiro urgente. Bloqueia a conversa.',
    help: [SMS_HELP],
    data: {
      kind: 'sms',
      sender: '+351 960 000 123',
      body: 'Olá! O meu telemóvel avariou e estou com este número novo. Podes fazer um MB Way urgente para pagar uma conta?',
    },
    steps: blockSms,
  },
  {
    id: 'sec-13', app: 'security', difficulty: 3,
    title: 'Email falso da Segurança Social',
    goal: 'Um email ameaça suspender a pensão se não atualizares os dados hoje. Denuncia como phishing.',
    help: [OUTLOOK_HELP],
    data: {
      kind: 'email',
      sender: 'alerta@seg-social-dados.example',
      subject: 'URGENTE: Atualize os seus dados ou a pensão será suspensa',
      body: 'A sua pensão será suspensa amanhã se não confirmar o seu NIF e palavra-passe bancária neste endereço.',
      link: 'www.segsocial-confirmar.example',
    },
    steps: reportEmail,
  },
  {
    id: 'sec-14', app: 'security', difficulty: 3,
    title: 'Aviso falso de prémio no navegador',
    goal: 'Uma página abriu sozinha a tentar assustar-te com vírus. Fecha o separador sem clicar nos botões.',
    help: [POPUP_HELP],
    data: { kind: 'popup' },
    steps: [closeTab],
  },
  {
    id: 'sec-15', app: 'security', difficulty: 3,
    title: 'Criar frase-passe longa para o banco',
    goal: 'Cria uma frase-passe forte e longa com quatro palavras e hífenes para proteger o acesso.',
    help: [PASSWORD_HELP, BANK_HELP],
    data: { kind: 'password', email: 'acesso.seguro@outlook.pt' },
    steps: [
      { instruction: 'Escreve a frase-passe de treino: **Ponte-Laranja-Vento-Livro**', hint: 'Uma frase de 4 palavras separadas por hífen é longa e difícil de adivinhar.', target: 'field:password', action: 'type', expectText: 'ponte-laranja-vento-livro', success: 'Frase-passe forte escrita.' },
      { instruction: 'Clica em **Criar conta**.', hint: 'Botão verde "Criar conta".', target: 'btn:createaccount', action: 'click', success: 'Excelente! Protegeste a conta com uma frase-passe forte.' },
    ],
  },
];
