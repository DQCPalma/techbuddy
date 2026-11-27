import type { ModuleContent } from '../types';

export const googleChrome: ModuleContent = {
  slug: 'google-chrome',
  title: 'Google Chrome',
  description: 'Domina o navegador mais usado: pesquisar, guardar favoritos, gerir separadores e imprimir páginas.',
  logo: 'google-chrome',
  color: '#4285F4',
  lessons: [
    {
      slug: 'navegar-internet',
      title: 'Navegar na Internet',
      description: 'Aprende a usar o Chrome para pesquisar e visitar sites.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'O Google Chrome é o navegador de internet mais popular. É a aplicação que usas para visitar websites, pesquisar informação e aceder a serviços online.',
        },
        {
          type: 'text',
          content: 'Na parte de cima do Chrome, tens a **barra de endereço** (também chamada "omnibox"). Podes escrever lá o endereço de um site (como www.google.pt) ou simplesmente escrever o que queres pesquisar.',
        },
        {
          type: 'tip',
          content: 'Não precisas de escrever "www." — basta escreveres o nome do site (por exemplo, "google.pt") e pressionar Enter.',
        },
        {
          type: 'text',
          content: 'Os **separadores** (tabs) permitem-te ter vários sites abertos ao mesmo tempo. Cada separador é como uma página diferente dentro do mesmo navegador.',
        },
      ],
      quiz: [
        {
          question: 'Para que serve a barra de endereço do Chrome?',
          options: [
            'Para enviar emails',
            'Para escrever endereços de sites ou pesquisar',
            'Para guardar ficheiros',
            'Para ver fotografias',
          ],
          correctIndex: 1,
          explanation: 'A barra de endereço serve tanto para escrever endereços de sites como para fazer pesquisas no Google.',
        },
        {
          question: 'O que são separadores (tabs)?',
          options: [
            'Botões para fechar o navegador',
            'Páginas diferentes abertas no mesmo navegador',
            'Pastas para guardar ficheiros',
            'Tipos de vírus',
          ],
          correctIndex: 1,
          explanation: 'Os separadores permitem ter vários sites abertos ao mesmo tempo, como páginas de um livro.',
        },
        {
          question: 'Precisas de escrever "www." antes do endereço de um site?',
          options: [
            'Sim, sempre',
            'Não, o Chrome adiciona automaticamente',
            'Só para sites portugueses',
            'Só para o Google',
          ],
          correctIndex: 1,
          explanation: 'Não é necessário escrever "www." — o Chrome trata disso automaticamente.',
        },
      ],
    },
    {
      slug: 'favoritos',
      title: 'Guardar Favoritos',
      description: 'Aprende a guardar os teus sites preferidos.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'Os **favoritos** (ou bookmarks) são atalhos para os sites que visitas frequentemente. Em vez de escrever o endereço todas as vezes, podes guardar o site e aceder a ele com um clique.',
        },
        {
          type: 'text',
          content: 'Para guardar um site nos favoritos, clica na **estrela** (☆) que aparece do lado direito da barra de endereço.',
        },
        {
          type: 'tip',
          content: 'Organiza os teus favoritos em pastas! Por exemplo: "Notícias", "Receitas", "Bancos". Assim encontras tudo mais rápido.',
        },
      ],
      quiz: [
        {
          question: 'O que são favoritos (bookmarks)?',
          options: [
            'Sites perigosos',
            'Atalhos para sites que visitas frequentemente',
            'Ficheiros do computador',
            'Emails importantes',
          ],
          correctIndex: 1,
          explanation: 'Favoritos são atalhos que guardam os endereços dos teus sites preferidos para acesso rápido.',
        },
        {
          question: 'Como se guarda um site nos favoritos?',
          options: [
            'Pressiona a tecla Delete',
            'Clica na estrela ao lado da barra de endereço',
            'Desliga o computador',
            'Fecha o navegador',
          ],
          correctIndex: 1,
          explanation: 'Clica na estrela (☆) ao lado da barra de endereço para guardar o site nos teus favoritos.',
        },
      ],
    },
    {
      slug: 'imprimir-paginas',
      title: 'Imprimir Páginas Web',
      description: 'Aprende a imprimir o conteúdo de um site.',
      estimatedTime: 5,
      sections: [
        {
          type: 'text',
          content: 'Às vezes precisas de imprimir uma página da internet — uma receita, um bilhete, uma confirmação. O Chrome tem uma função fácil para isso.',
        },
        {
          type: 'text',
          content: 'Para imprimir, usa o atalho **Ctrl + P** ou clica nos três pontos (⋮) no canto superior direito e escolhe **"Imprimir"**.',
        },
        {
          type: 'tip',
          content: 'Antes de imprimir, verifica a pré-visualização. Podes escolher quantas páginas imprimir e se queres imprimir a cores ou a preto e branco.',
        },
      ],
      quiz: [
        {
          question: 'Qual é o atalho de teclado para imprimir?',
          options: ['Ctrl + I', 'Ctrl + P', 'Ctrl + S', 'Ctrl + D'],
          correctIndex: 1,
          explanation: 'Ctrl + P abre a janela de impressão. P de "Print" (imprimir em inglês).',
        },
        {
          question: 'O que deves verificar antes de imprimir?',
          options: ['A data', 'A pré-visualização da impressão', 'O email', 'A password'],
          correctIndex: 1,
          explanation: 'Verifica sempre a pré-visualização para garantir que tudo está correto antes de gastar papel e tinta.',
        },
      ],
    },
  ],
};
