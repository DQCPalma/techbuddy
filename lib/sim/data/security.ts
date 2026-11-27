import type { SimScenario } from '../types';

// SEGURANÇA ONLINE — 10 cenários reais, do mais básico ao mais difícil.
// Em cada caso, a ação certa é SEMPRE a opção segura. O motor corrige cliques perigosos.
export const security: SimScenario[] = [
  {
    id: 'sec-1', app: 'security', difficulty: 1,
    title: 'Reconhecer um email falso',
    goal: 'Recebeste um email a dizer que ganhaste 1 milhão de euros. É falso! Não cliques no link.',
    data: { kind: 'email' },
    steps: [
      { instruction: 'Isto é uma burla. **Não** cliques no link. Clica em **Marcar como falso**.', hint: 'Ninguém oferece dinheiro assim. O botão laranja "Marcar como falso" avisa o teu correio.', target: 'btn:report', action: 'click', success: 'Muito bem! Marcaste como falso.' },
      { instruction: 'Agora **Elimina** o email.', hint: 'O botão "Eliminar" com o caixote do lixo.', target: 'btn:delete', action: 'click', success: 'Boa! Email apagado em segurança.' },
    ],
  },
  {
    id: 'sec-2', app: 'security', difficulty: 1,
    title: 'Mensagem falsa no telemóvel',
    goal: 'Recebeste uma SMS a dizer que tês uma encomenda retida e tens de pagar. É burla.',
    data: { kind: 'sms' },
    steps: [
      { instruction: 'Não abras o link. Clica em **Denunciar**.', hint: 'Os CTT nunca pedem pagamentos por SMS com links estranhos. O botão laranja "Denunciar".', target: 'btn:report', action: 'click', success: 'Muito bem! Denunciaste a mensagem.' },
      { instruction: 'Agora **Apaga** a mensagem.', hint: 'O botão "Apagar".', target: 'btn:delete', action: 'click', success: 'Boa! Mensagem apagada. Nunca cliques nesses links.' },
    ],
  },
  {
    id: 'sec-3', app: 'security', difficulty: 2,
    title: 'Janela de vírus falsa',
    goal: 'Apareceu uma janela a dizer que o teu computador está infetado. É mentira para te assustar.',
    data: { kind: 'popup' },
    steps: [
      { instruction: 'Não descarregues nada nem ligues para o número. Simplesmente **fecha a janela** no X.', hint: 'Estes avisos são falsos. O X está no canto superior direito da janela vermelha.', target: 'btn:closepopup', action: 'click', success: 'Perfeito! Fechaste a janela sem cair na armadilha.' },
    ],
  },
  {
    id: 'sec-4', app: 'security', difficulty: 2,
    title: 'Escolher o site verdadeiro',
    goal: 'Queres entrar no site do teu banco. Escolhe o endereço verdadeiro e seguro.',
    data: { kind: 'link' },
    steps: [
      { instruction: 'Escolhe o endereço seguro: o que começa por **https** e termina em **.pt**.', hint: 'O verdadeiro é https://www.cgd.pt (tem cadeado e o nome certo). O outro, com .xyz, é falso.', target: 'link:safe', action: 'click', success: 'Muito bem! Escolheste o site verdadeiro do banco.' },
    ],
  },
  {
    id: 'sec-5', app: 'security', difficulty: 2,
    title: 'Criar uma palavra-passe forte',
    goal: 'Vais criar uma conta. Escolhe uma palavra-passe forte, difícil de adivinhar.',
    data: { kind: 'password' },
    steps: [
      { instruction: 'Escreve uma palavra-passe forte, por exemplo: **Casa&Jardim2024**', hint: 'Uma boa palavra-passe mistura letras grandes e pequenas, números e um símbolo. Evita datas de nascimento.', target: 'field:password', action: 'type', expectText: 'casa', success: 'Boa escolha! É forte e difícil de adivinhar.' },
      { instruction: 'Clica em **Criar conta**.', hint: 'O botão verde "Criar conta".', target: 'btn:createaccount', action: 'click', success: 'Conta criada com uma palavra-passe segura!' },
    ],
  },
  {
    id: 'sec-6', app: 'security', difficulty: 2,
    title: 'Email falso do "banco"',
    goal: 'Um email diz que a tua conta vai ser bloqueada e pede os teus dados. O banco nunca faz isto.',
    data: {
      kind: 'email',
      sender: 'seguranca@banco-millennium-aviso.com',
      subject: 'A sua conta será bloqueada hoje',
      body: 'Detetámos um problema. Confirme os seus dados clicando no link abaixo ou a sua conta será bloqueada ainda hoje.',
    },
    steps: [
      { instruction: 'O banco nunca pede dados por email. **Não** cliques. Clica em **Marcar como falso**.', hint: 'Repara no endereço estranho do remetente e na pressão ("ainda hoje"). O botão laranja.', target: 'btn:report', action: 'click', success: 'Muito bem! Reconheceste a burla.' },
      { instruction: '**Elimina** o email.', hint: 'O botão "Eliminar".', target: 'btn:delete', action: 'click', success: 'Boa! Na dúvida, liga ao banco pelo número oficial do cartão.' },
    ],
  },
  {
    id: 'sec-7', app: 'security', difficulty: 2,
    title: 'Prémio falso por SMS',
    goal: 'Uma SMS diz que ganhaste um vale de 500€ do Continente. É um truque para te roubar dados.',
    data: {
      kind: 'sms',
      sender: 'ContinenteVale',
      body: 'Ganhou um vale de 500€ do Continente! Clique para receber: http://continente-vale.xyz',
    },
    steps: [
      { instruction: 'Prémios fáceis assim são burla. Clica em **Denunciar**.', hint: 'O endereço termina em .xyz e não é o site oficial. O botão laranja "Denunciar".', target: 'btn:report', action: 'click', success: 'Muito bem! Não caíste no truque.' },
      { instruction: '**Apaga** a mensagem.', hint: 'O botão "Apagar".', target: 'btn:delete', action: 'click', success: 'Boa! Mensagem apagada.' },
    ],
  },
  {
    id: 'sec-8', app: 'security', difficulty: 1,
    title: 'Fechar um aviso falso',
    goal: 'Mais uma janela a tentar assustar-te. Já sabes o que fazer.',
    data: { kind: 'popup' },
    steps: [
      { instruction: 'Não cliques em "descarregar" nem ligues. **Fecha** a janela no X.', hint: 'O X no canto superior direito da janela vermelha. Nunca descarregues o que ela pede.', target: 'btn:closepopup', action: 'click', success: 'Perfeito! Ignoraste o aviso falso.' },
    ],
  },
  {
    id: 'sec-9', app: 'security', difficulty: 3,
    title: 'Email falso da "Apple"',
    goal: 'Um email diz que o teu Apple ID foi bloqueado e pede para verificares a conta. É phishing.',
    data: {
      kind: 'email',
      sender: 'suporte@apple-id-seguro.com',
      subject: 'O seu Apple ID foi bloqueado',
      body: 'Verifique a sua conta nas próximas 24 horas clicando no link, ou a conta será eliminada permanentemente.',
    },
    steps: [
      { instruction: 'O endereço não é da Apple e mete pressão. **Não** cliques. Clica em **Marcar como falso**.', hint: 'Empresas verdadeiras não ameaçam eliminar a conta em 24h. O botão laranja.', target: 'btn:report', action: 'click', success: 'Excelente! Reconheceste o phishing.' },
      { instruction: '**Elimina** o email.', hint: 'O botão "Eliminar".', target: 'btn:delete', action: 'click', success: 'Boa! Já estás atento às burlas mais comuns.' },
    ],
  },
  {
    id: 'sec-10', app: 'security', difficulty: 3,
    title: 'Outra palavra-passe forte',
    goal: 'Cria mais uma conta com uma palavra-passe forte e diferente das outras.',
    data: { kind: 'password' },
    steps: [
      { instruction: 'Escreve uma palavra-passe forte, por exemplo: **Flores!Primavera7**', hint: 'Usa uma palavra-passe diferente para cada conta. Mistura maiúsculas, minúsculas, números e um símbolo.', target: 'field:password', action: 'type', expectText: 'flores', success: 'Excelente palavra-passe!' },
      { instruction: 'Clica em **Criar conta**.', hint: 'O botão verde "Criar conta".', target: 'btn:createaccount', action: 'click', success: 'Parabéns! Já sabes criar palavras-passe seguras e evitar burlas.' },
    ],
  },
];
