import type { ModuleContent } from '../types';

export const bigTech: ModuleContent = {
  slug: 'big-tech',
  title: 'Big Tech',
  description: 'Conhece as maiores empresas de tecnologia (Google, Microsoft, Meta, Apple, Amazon e NVIDIA) e descobre que apps, nuvens, emails e browsers pertencem a cada uma.',
  logo: 'big-tech',
  color: '#6366F1',
  lessons: [
    {
      slug: 'as-seis-gigantes-tecnologia',
      title: 'As 6 Gigantes da Tecnologia',
      description: 'Quem são a Google, Microsoft, Meta, Apple, Amazon e NVIDIA e o que faz cada uma.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: 'Quase todas as aplicações que usamos todos os dias pertencem a seis grandes empresas mundiais — chamadas **Big Tech**:',
        },
        {
          type: 'text',
          content: '• **Google (Alphabet):** pesquisa Google, Chrome, Gmail, YouTube, Google Maps, Google Keep, Google Drive, Android e Gemini.\n• **Microsoft:** Windows 11, Word, Excel, Outlook, OneDrive, Microsoft Edge, Microsoft Store, Bing e Copilot.\n• **Meta:** redes sociais e mensagens — Facebook, Instagram e WhatsApp.\n• **Apple:** iPhone, iPad, Mac, macOS, Safari, iCloud e App Store.\n• **Amazon:** a maior loja online do mundo (Amazon.es / Prime), Kindle, Alexa e a nuvem profissional AWS.\n• **NVIDIA:** não faz redes sociais nem emails — fabrica os **processadores gráficos (GPUs)** que dão potência aos jogos e a quase toda a Inteligência Artificial do mundo.',
        },
        {
          type: 'tip',
          content: 'Saber que empresa faz cada serviço ajuda-te a perceber que conta usar: por exemplo, a tua conta Google abre o Gmail, o YouTube, o Keep e o Google Drive!',
        },
      ],
      quiz: [
        {
          question: 'Qual destas empresas é dona do Facebook, Instagram e WhatsApp?',
          options: ['Microsoft', 'Meta', 'NVIDIA', 'Amazon'],
          correctIndex: 1,
          explanation: 'A Meta (antiga Facebook Inc.) é a dona do Facebook, Instagram e WhatsApp.',
        },
      ],
    },
    {
      slug: 'browsers-pesquisa-sistemas',
      title: 'Browsers, Motores de Pesquisa e Sistemas',
      description: 'Compara Chrome, Edge e Safari; Google e Bing; Windows, Android e iOS.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'Cada gigante tem o seu **navegador (browser)** e o seu **sistema operativo**:\n• **Google:** navegador **Chrome**, motor de pesquisa **Google**, sistema de telemóvel **Android**.\n• **Microsoft:** navegador **Microsoft Edge**, motor de pesquisa **Bing**, sistema de computador **Windows 11**.\n• **Apple:** navegador **Safari**, sistemas **iOS** (iPhone) e **macOS** (Mac).',
        },
        {
          type: 'tip',
          content: 'Podes usar o Google Chrome num computador Windows (da Microsoft) ou num Mac (da Apple) — os browsers funcionam em quase todos os computadores.',
        },
      ],
      quiz: [
        {
          question: 'Qual é o navegador (browser) oficial da Microsoft que já vem instalado no Windows 11?',
          options: ['Safari', 'Microsoft Edge', 'WhatsApp', 'OneDrive'],
          correctIndex: 1,
          explanation: 'O Microsoft Edge é o navegador oficial da Microsoft, tal como o Chrome é da Google e o Safari é da Apple.',
        },
      ],
    },
    {
      slug: 'email-nuvem-produtividade',
      title: 'Email, Nuvem e Ferramentas de Trabalho',
      description: 'Compara Gmail vs Outlook vs iCloud e Google Drive vs OneDrive vs iCloud vs AWS.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'Quando precisas de **email** e **armazenamento na nuvem**, cada empresa tem o seu conjunto:\n• **Google:** **Gmail** (email) + **Google Drive** (nuvem) + Google Docs/Keep.\n• **Microsoft:** **Outlook** (email) + **OneDrive** (nuvem) + **Word e Excel**.\n• **Apple:** **iCloud Mail** (email) + **iCloud Drive** (nuvem para iPhone e Mac).\n• **Amazon:** **AWS (Amazon Web Services)** — a maior nuvem empresarial onde correm milhares de sites e apps (como a Netflix).',
        },
      ],
      quiz: [
        {
          question: 'Qual é o serviço de nuvem da Microsoft que funciona em conjunto com o Windows 11 e o Word?',
          options: ['iCloud', 'OneDrive', 'Instagram', 'Safari'],
          correctIndex: 1,
          explanation: 'O OneDrive é a nuvem da Microsoft, equivalente ao Google Drive (Google) e ao iCloud (Apple).',
        },
      ],
    },
    {
      slug: 'ia-chips-comercio',
      title: 'Inteligência Artificial, Chips e Comércio Online',
      description: 'Percebe o papel da NVIDIA na IA, a Amazon no comércio e os assistentes de IA.',
      estimatedTime: 6,
      sections: [
        {
          type: 'text',
          content: 'A **NVIDIA** é a empresa por trás da revolução da Inteligência Artificial: os seus chips (**GPUs**) treinam e executam assistentes como o ChatGPT, o Gemini (da Google) e o Copilot (da Microsoft).',
        },
        {
          type: 'text',
          content: 'Já a **Amazon** domina as compras online (entrega rápida com Amazon Prime), os livros digitais (Kindle) e a nuvem empresarial (AWS).',
        },
      ],
      quiz: [
        {
          question: 'Pelo que é principalmente conhecida a NVIDIA no mundo da tecnologia?',
          options: [
            'Por ser um serviço de email gratuito',
            'Por fabricar os processadores gráficos (GPUs) que alimentam jogos e Inteligência Artificial',
            'Por ser uma rede social de fotografias',
            'Por fabricar impressoras domésticas',
          ],
          correctIndex: 1,
          explanation: 'A NVIDIA fabrica os chips gráficos (GPUs) usados nos centros de dados de Inteligência Artificial e em computadores avançados.',
        },
      ],
    },
  ],
};
