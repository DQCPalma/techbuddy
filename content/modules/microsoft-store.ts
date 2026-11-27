import type { ModuleContent } from '../types';

export const microsoftStore: ModuleContent = {
  slug: 'microsoft-store',
  title: 'Microsoft Store',
  description: 'Instala aplicações com segurança, atualiza programas e descobre apps úteis.',
  logo: 'microsoft-store',
  color: '#00BCF2',
  lessons: [
    {
      slug: 'encontrar-apps',
      title: 'Encontrar Aplicações',
      description: 'Aprende a pesquisar e encontrar apps na Store.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'A Microsoft Store é a "loja" oficial do Windows onde podes instalar aplicações com segurança. É como uma App Store para o computador.',
        },
        {
          type: 'text',
          content: 'Podes encontrar apps gratuitas e pagas. A Store garante que as aplicações são seguras e atualizadas.',
        },
        {
          type: 'tip',
          content: 'Instala apps apenas da Microsoft Store ou de sites oficiais para manteres o computador seguro.',
        },
      ],
      quiz: [
        {
          question: 'Porque é mais seguro instalar apps da Microsoft Store?',
          options: [
            'São mais baratas',
            'São verificadas pela Microsoft',
            'São mais bonitas',
            'Não precisam de internet',
          ],
          correctIndex: 1,
          explanation: 'As aplicações da Store são verificadas pela Microsoft, garantindo que são seguras.',
        },
      ],
    },
    {
      slug: 'instalar-atualizar',
      title: 'Instalar e Atualizar',
      description: 'Instala novas apps e mantém-nas atualizadas.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: 'Para instalar uma aplicação, encontra-a na Store e clica no botão **"Obter"** (para apps gratuitas) ou **"Comprar"** (para apps pagas).',
        },
        {
          type: 'text',
          content: 'As atualizações mantêm as apps seguras e com novas funcionalidades. A Store pode atualizar automaticamente, mas podes verificar manualmente.',
        },
        {
          type: 'tip',
          content: 'Vai a **Biblioteca** (no fundo do menu esquerdo) para ver as atualizações disponíveis.',
        },
      ],
      quiz: [
        {
          question: 'O que significa o botão "Obter" na Microsoft Store?',
          options: [
            'Comprar a aplicação',
            'Instalar a aplicação gratuitamente',
            'Remover a aplicação',
            'Atualizar a aplicação',
          ],
          correctIndex: 1,
          explanation: 'O botão "Obter" indica que a aplicação é gratuita e será instalada no computador.',
        },
      ],
    },
  ],
};
