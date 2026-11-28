import type { ModuleContent } from '../types';

export const onedrive: ModuleContent = {
  slug: 'onedrive',
  title: 'OneDrive',
  description: 'Guarda os teus documentos e fotografias na nuvem da Microsoft, partilha com a família e acede em qualquer dispositivo.',
  logo: 'onedrive',
  color: '#0078D4',
  lessons: [
    {
      slug: 'o-que-e-onedrive',
      title: 'O que é a Nuvem e o OneDrive',
      description: 'Percebe como o OneDrive protege os teus ficheiros e fotografias.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'O **OneDrive** é o serviço de armazenamento na nuvem da **Microsoft**. Em vez de guardares as tuas fotos e cartas apenas no disco do computador, o OneDrive guarda uma cópia segura na internet, associada à tua conta Microsoft.',
        },
        {
          type: 'text',
          content: 'A grande vantagem: se o computador avariar, não perdes as fotografias nem os documentos — e podes aceder-lhes noutro computador ou no telemóvel em **onedrive.live.com**.',
        },
        {
          type: 'tip',
          content: 'No Windows 11, o OneDrive já vem integrado no Explorador de Ficheiros com o ícone de uma nuvem azul.',
        },
      ],
      quiz: [
        {
          question: 'Qual é a principal vantagem de guardar fotografias no OneDrive?',
          options: [
            'Ocupam mais espaço no teclado',
            'Ficam protegidas na nuvem e acessíveis noutros dispositivos mesmo que o PC avarie',
            'Só podem ser vistas à noite',
            'Apagam-se automaticamente ao fim de um dia',
          ],
          correctIndex: 1,
          explanation: 'O OneDrive mantém uma cópia na nuvem, protegendo os teus ficheiros contra avarias e permitindo o acesso a partir de vários dispositivos.',
        },
      ],
    },
    {
      slug: 'carregar-organizar-onedrive',
      title: 'Carregar e Organizar Ficheiros',
      description: 'Cria pastas, carrega documentos do computador e encontra tudo pela pesquisa.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'No OneDrive na web, o botão azul **+ Adicionar novo** (no canto superior esquerdo) permite criar uma **Pasta** nova ou **Carregar ficheiros** que tenhas no computador.',
        },
        {
          type: 'text',
          content: 'Para gerir qualquer ficheiro ou pasta, clica nos **três pontos (⋯)** ou com o **botão direito** do rato para mudar o nome, transferir para o PC ou eliminar.',
        },
      ],
      quiz: [
        {
          question: 'Onde clicas no OneDrive para enviar um ficheiro do computador para a nuvem?',
          options: [
            'Em Reciclagem',
            'Em + Adicionar novo → Carregar ficheiros',
            'No relógio do Windows',
            'No botão de fechar o navegador',
          ],
          correctIndex: 1,
          explanation: 'O botão "+ Adicionar novo" abre o menu para criar pastas e carregar ficheiros ou pastas do computador.',
        },
      ],
    },
    {
      slug: 'partilhar-reciclagem-onedrive',
      title: 'Partilhar e Recuperar da Reciclagem',
      description: 'Partilha ficheiros com a família e recupera itens apagados por engano.',
      estimatedTime: 5,
      sections: [
        {
          type: 'text',
          content: 'Com o OneDrive não precisas de anexar ficheiros pesados no email: basta clicar em **Partilhar** num ficheiro ou pasta, escrever o email do familiar (ou copiar a ligação) e enviar.',
        },
        {
          type: 'text',
          content: 'Se apagares um ficheiro por engano, ele vai para a **Reciclagem** (no menu da esquerda). Lá podes selecioná-lo e clicar em **Restaurar** para o trazer de volta.',
        },
      ],
      quiz: [
        {
          question: 'O que podes fazer se eliminares um documento por engano no OneDrive?',
          options: [
            'Perde-se para sempre no mesmo segundo',
            'Vais à Reciclagem do OneDrive e clicas em Restaurar',
            'Tens de comprar outro computador',
            'Reinicias o router',
          ],
          correctIndex: 1,
          explanation: 'Os ficheiros eliminados ficam na Reciclagem do OneDrive durante vários dias, onde podem ser restaurados com um clique.',
        },
      ],
    },
  ],
};
