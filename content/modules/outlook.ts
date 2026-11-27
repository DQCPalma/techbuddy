import type { ModuleContent } from '../types';

export const outlook: ModuleContent = {
  slug: 'outlook',
  title: 'Microsoft Outlook',
  description: 'Envia e organiza emails, cria pastas, usa o calendário e gere os teus contactos.',
  logo: 'outlook',
  color: '#0072C6',
  lessons: [
    {
      slug: 'enviar-email',
      title: 'Enviar um Email',
      description: 'Aprende a escrever e enviar emails no Outlook.',
      estimatedTime: 10,
      sections: [
        {
          type: 'text',
          content: 'O email é uma das formas mais usadas de comunicação digital. Com o Microsoft Outlook, podes enviar e receber emails, como se fossem cartas digitais instantâneas.',
        },
        {
          type: 'text',
          content: 'Para enviar um email, precisas de três coisas:\n1. O **endereço de email** do destinatário (para quem queres enviar)\n2. O **assunto** (o título do email)\n3. A **mensagem** (o que queres dizer)',
        },
        {
          type: 'tip',
          content: 'Escreve sempre um assunto claro e breve. Por exemplo: "Jantar de sábado" em vez de deixar vazio.',
        },
      ],
      quiz: [
        {
          question: 'O que precisas para enviar um email?',
          options: [
            'Só o assunto',
            'O endereço do destinatário, assunto e mensagem',
            'Apenas a mensagem',
            'O número de telefone',
          ],
          correctIndex: 1,
          explanation: 'Para enviar um email completo, precisas do endereço do destinatário, um assunto e a mensagem.',
        },
        {
          question: 'Porque é importante escrever um assunto no email?',
          options: [
            'Não é importante',
            'Para o destinatário saber do que se trata antes de abrir',
            'Para decorar o email',
            'Para o email chegar mais rápido',
          ],
          correctIndex: 1,
          explanation: 'O assunto ajuda o destinatário a perceber o conteúdo do email sem ter de o abrir.',
        },
      ],
    },
    {
      slug: 'organizar-pastas',
      title: 'Organizar Emails em Pastas',
      description: 'Aprende a criar pastas e mover emails para as manter organizadas.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: 'Com o tempo, a caixa de entrada enche-se de emails. Criar **pastas** ajuda-te a organizar tudo — como gavetas numa cómoda.',
        },
        {
          type: 'text',
          content: 'Podes criar pastas como: "Família", "Médico", "Contas", "Receitas". Depois, moves os emails para a pasta correta.',
        },
        {
          type: 'tip',
          content: 'No Outlook, podes arrastar emails diretamente para as pastas no painel da esquerda.',
        },
      ],
      quiz: [
        {
          question: 'Para que servem as pastas no email?',
          options: [
            'Para apagar emails',
            'Para organizar emails por categorias',
            'Para enviar emails mais rápido',
            'Para bloquear spam',
          ],
          correctIndex: 1,
          explanation: 'As pastas servem para organizar os teus emails em categorias, tornando mais fácil encontrar o que precisas.',
        },
        {
          question: 'Como se move um email para uma pasta no Outlook?',
          options: [
            'Apaga-se e recria-se',
            'Arrasta-se o email para a pasta desejada',
            'Imprime-se o email',
            'Envia-se de novo',
          ],
          correctIndex: 1,
          explanation: 'Podes arrastar o email diretamente para a pasta no painel esquerdo.',
        },
      ],
    },
    {
      slug: 'calendario',
      title: 'Usar o Calendário',
      description: 'Agenda compromissos e lembretes no calendário do Outlook.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'O Outlook tem um calendário integrado que te ajuda a não esquecer compromissos importantes — consultas médicas, aniversários, reuniões.',
        },
        {
          type: 'text',
          content: 'Para aceder ao calendário, clica no ícone de **calendário** no fundo do painel esquerdo. Para criar um evento, clica no dia e hora desejados.',
        },
        {
          type: 'tip',
          content: 'Podes configurar lembretes para te avisarem antes do evento — por exemplo, 15 minutos ou 1 dia antes.',
        },
      ],
      quiz: [
        {
          question: 'Para que serve o calendário do Outlook?',
          options: [
            'Para enviar emails',
            'Para agendar compromissos e receber lembretes',
            'Para editar fotografias',
            'Para navegar na internet',
          ],
          correctIndex: 1,
          explanation: 'O calendário do Outlook serve para agendar eventos e receber lembretes automáticos.',
        },
        {
          question: 'Como se cria um evento no calendário?',
          options: [
            'Envia um email para ti mesmo',
            'Clica no dia desejado e preenche os detalhes',
            'Liga para a Microsoft',
            'Instala uma aplicação separada',
          ],
          correctIndex: 1,
          explanation: 'Basta clicar no dia desejado, escrever o nome do evento e guardar.',
        },
      ],
    },
  ],
};
