import type { ModuleContent } from '../types';

export const ferramentasIa: ModuleContent = {
  slug: 'ferramentas-ia',
  title: 'Ferramentas de IA',
  description: 'Usa o ChatGPT, Gemini e Abacus AI para fazer perguntas, obter ajuda e aprender coisas novas.',
  logo: 'ai-tools',
  color: '#8B5CF6',
  lessons: [
    {
      slug: 'o-que-e-ia',
      title: 'O que é a Inteligência Artificial?',
      description: 'Percebe o que é a IA e como te pode ajudar no dia a dia.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'A **Inteligência Artificial** (IA) são programas de computador muito inteligentes que conseguem entender texto, responder a perguntas e ajudar-te com tarefas do dia a dia.',
        },
        {
          type: 'text',
          content: 'Pensa na IA como um assistente muito paciente que sabe muito sobre muitos assuntos. Podes perguntar-lhe quase tudo!',
        },
        {
          type: 'text',
          content: 'Existem vários assistentes de IA populares:\n• **ChatGPT** — feito pela OpenAI\n• **Gemini** — feito pela Google\n• **Abacus AI** — uma plataforma com vários modelos de IA',
        },
        {
          type: 'tip',
          content: 'A IA é uma ferramenta — ajuda-te muito, mas verifica sempre informação importante com fontes oficiais.',
        },
      ],
      quiz: [
        {
          question: 'O que é a Inteligência Artificial?',
          options: [
            'Um robô físico',
            'Programas de computador inteligentes que entendem e respondem a perguntas',
            'Uma rede social',
            'Um tipo de vírus',
          ],
          correctIndex: 1,
          explanation: 'A IA são programas avançados que entendem linguagem humana e ajudam com várias tarefas.',
        },
        {
          question: 'Deves confiar cegamente em tudo o que a IA diz?',
          options: [
            'Sim, está sempre certa',
            'Não, verifica sempre informação importante',
            'Depende do dia',
            'Sim, se for o ChatGPT',
          ],
          correctIndex: 1,
          explanation: 'A IA é muito útil, mas pode cometer erros. Verifica sempre informação importante.',
        },
      ],
    },
    {
      slug: 'chatgpt-gemini',
      title: 'Usar o ChatGPT e Gemini',
      description: 'Aprende a fazer boas perguntas à IA.',
      estimatedTime: 8,
      sections: [
        {
          type: 'text',
          content: 'Para usar o **ChatGPT**, visita chat.openai.com. Para o **Gemini**, visita gemini.google.com. Ambos funcionam da mesma forma: escreves uma pergunta e recebes uma resposta.',
        },
        {
          type: 'text',
          content: 'Dicas para fazer boas perguntas:\n• Sê específica — "Dá-me uma receita fácil de bolo de chocolate" é melhor que "dá-me uma receita"\n• Dá contexto — "Estou a aprender Excel. Explica-me o que é uma fórmula de forma simples"\n• Pede para simplificar — "Explica como se eu tivesse 10 anos"',
        },
        {
          type: 'tip',
          content: 'Podes pedir à IA para reescrever a resposta se não percebeste — "Podes explicar de forma mais simples?"',
        },
      ],
      quiz: [
        {
          question: 'Qual destas é a melhor pergunta para fazer à IA?',
          options: [
            '"receita"',
            '"Dá-me uma receita fácil de sopa de legumes para 4 pessoas"',
            '"comida"',
            '"coisas para comer"',
          ],
          correctIndex: 1,
          explanation: 'Quanto mais específica for a pergunta, melhor será a resposta. Dá detalhes ao assistente!',
        },
      ],
    },
    {
      slug: 'abacus-ai',
      title: 'Usar o Abacus AI',
      description: 'Descobre o Abacus AI como ferramenta versátil de IA.',
      estimatedTime: 7,
      sections: [
        {
          type: 'text',
          content: 'O **Abacus AI** é uma plataforma que reúne vários modelos de IA num só lugar. Podes usá-lo para fazer perguntas, analisar documentos e muito mais.',
        },
        {
          type: 'text',
          content: 'O Abacus AI tem uma vantagem: acede a múltiplos modelos de IA, escolhendo o melhor para cada pergunta. É como ter vários assistentes especializados.',
        },
        {
          type: 'tip',
          content: 'O Abacus AI pode analisar ficheiros PDF e imagens — carrega um documento e faz perguntas sobre ele!',
        },
      ],
      quiz: [
        {
          question: 'O que distingue o Abacus AI de outros assistentes?',
          options: ['É mais bonito', 'Acede a múltiplos modelos de IA', 'Só funciona em inglês', 'É mais caro'],
          correctIndex: 1,
          explanation: 'O Abacus AI tem acesso a vários modelos de IA, podendo escolher o melhor para cada tarefa.',
        },
      ],
    },
  ],
};
