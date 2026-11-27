import type { ModuleContent } from '../types';

export const segurancaOnline: ModuleContent = {
  slug: 'seguranca-online',
  title: 'Segurança Online',
  description: 'Protege-te na internet: banca online segura, passwords fortes e como reconhecer fraudes.',
  logo: 'security',
  color: '#DC2626',
  lessons: [
    {
      slug: 'passwords-seguras',
      title: 'Passwords Seguras',
      description: 'Aprende a criar e gerir passwords fortes.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'A **password** (ou palavra-passe) é a chave que protege as tuas contas online. Uma password fraca é como uma porta sem tranca.',
        },
        {
          type: 'text',
          content: 'Regras de ouro para passwords:\n• Mínimo 12 caracteres\n• Mistura letras maiúsculas, minúsculas, números e símbolos\n• Nunca uses datas de nascimento, nomes de familiares ou "123456"\n• Usa passwords diferentes para cada conta',
        },
        {
          type: 'tip',
          content: 'Uma boa técnica: pensa numa frase e transforma-a. "Gosto de café às 9 da manhã!" → "GdC@9dM!"',
        },
      ],
      quiz: [
        {
          question: 'Qual destas é a password mais segura?',
          options: ['123456', 'password', 'maria1960', 'Mj#9kL!2pQw'],
          correctIndex: 3,
          explanation: 'Uma password segura tem letras maiúsculas e minúsculas, números e símbolos, sem palavras comuns.',
        },
        {
          question: 'Deves usar a mesma password em todas as contas?',
          options: [
            'Sim, para não esquecer',
            'Não, cada conta deve ter uma password diferente',
            'Sim, se for forte',
            'Depende do site',
          ],
          correctIndex: 1,
          explanation: 'Usa passwords diferentes para cada conta. Se uma for descoberta, as outras ficam protegidas.',
        },
      ],
    },
    {
      slug: 'reconhecer-fraudes',
      title: 'Reconhecer Fraudes',
      description: 'Aprende a identificar emails e sites falsos.',
      estimatedTime: 9,
      sections: [
        {
          type: 'text',
          content: 'Na internet existem pessoas mal-intencionadas que tentam enganar-te para roubar dados pessoais ou dinheiro. Chama-se **phishing** quando fingem ser uma entidade de confiança.',
        },
        {
          type: 'text',
          content: 'Sinais de alerta:\n• Emails com erros de português e tom urgente ("A sua conta será bloqueada!")\n• Links estranhos que não correspondem ao site oficial\n• Pedidos de dados pessoais, passwords ou códigos bancários\n• Ofertas demasiado boas para ser verdade',
        },
        {
          type: 'tip',
          content: 'O teu banco NUNCA te vai pedir a password por email ou telefone. Se receberes algo assim, é fraude!',
        },
      ],
      quiz: [
        {
          question: 'O que é phishing?',
          options: [
            'Um tipo de pesca',
            'Uma técnica de fraude que finge ser uma entidade de confiança',
            'Um programa do computador',
            'Uma forma de proteger o email',
          ],
          correctIndex: 1,
          explanation: 'Phishing é uma fraude onde criminosos fingem ser bancos, lojas ou serviços para roubar os teus dados.',
        },
        {
          question: 'O banco pode pedir-te a password por email?',
          options: ['Sim, se for urgente', 'Não, nunca', 'Só por telefone', 'Sim, uma vez por ano'],
          correctIndex: 1,
          explanation: 'O teu banco NUNCA te vai pedir a password por email, SMS ou telefone. É sempre fraude!',
        },
      ],
    },
    {
      slug: 'banca-online',
      title: 'Banca Online Segura',
      description: 'Usa o homebanking com segurança.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'O **homebanking** permite-te consultar o saldo, fazer transferências e pagar contas sem ir ao banco. É seguro se seguires algumas regras.',
        },
        {
          type: 'text',
          content: 'Regras de segurança:\n• Acede sempre pelo site oficial do banco (escreve o endereço tu)\n• Verifica que o endereço começa com **https://** e tem o cadeado 🔒\n• Nunca acedas ao banco por links recebidos por email\n• Fecha sempre a sessão quando acabares\n• Não uses computadores públicos para o banco',
        },
        {
          type: 'tip',
          content: 'Guarda o endereço do teu banco nos favoritos do Chrome. Assim acedes sempre ao site correto sem risco de errar.',
        },
      ],
      quiz: [
        {
          question: 'O que deves verificar antes de fazer login no banco online?',
          options: [
            'A cor do site',
            'Que o endereço tem https:// e o cadeado',
            'O tamanho do logótipo',
            'Se o site tem imagens bonitas',
          ],
          correctIndex: 1,
          explanation: 'Verifica sempre que o endereço começa com https:// e tem o ícone do cadeado.',
        },
        {
          question: 'Deves aceder ao banco por links recebidos por email?',
          options: [
            'Sim, é mais rápido',
            'Não, escreve sempre o endereço tu ou usa os favoritos',
            'Sim, se vier do banco',
            'Depende do email',
          ],
          correctIndex: 1,
          explanation: 'Nunca acedas ao banco por links de email. Escreve sempre o endereço tu ou usa os favoritos.',
        },
      ],
    },
  ],
};
