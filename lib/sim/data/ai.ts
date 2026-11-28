import type { SimHelpLink, SimScenario, SimStep } from '../types';

const CHATGPT_HELP: SimHelpLink = {
  kind: 'article', label: 'Começar a usar o ChatGPT', url: 'https://help.openai.com/pt-pt/articles/9125172-the-chatgpt-home-page',
};
const PROMPT_HELP: SimHelpLink = {
  kind: 'article', label: 'Escrever bons pedidos no ChatGPT', url: 'https://help.openai.com/pt-pt/articles/10032626-prompt-engineering-best-practices-for-chatgpt',
};
const GEMINI_HELP: SimHelpLink = {
  kind: 'article', label: 'Usar o Gemini no computador', url: 'https://support.google.com/gemini/answer/13275745?co=GENIE.Platform%3DDesktop&hl=pt',
};
const COPILOT_HELP: SimHelpLink = {
  kind: 'article', label: 'Obter ajuda com o Copilot (Microsoft)', url: 'https://support.microsoft.com/pt-pt/microsoft-365-copilot/',
};

function writePrompt(prompt: string): SimStep {
  return {
    instruction: `Na caixa da mensagem, escreve **${prompt}**`,
    hint: 'A caixa de texto está por baixo da conversa.',
    target: 'field:prompt', action: 'type', expectText: prompt, success: 'Pedido escrito.',
  };
}

const sendPrompt: SimStep = {
  instruction: 'Clica em **Enviar**.',
  hint: 'Usa o botão com uma seta junto à caixa da mensagem.',
  target: 'btn:send', action: 'click', success: 'A resposta apareceu na conversa.',
};
const pressEnter: SimStep = {
  instruction: 'Carrega em **Enter** para enviar.',
  hint: 'Deixa o cursor na caixa da mensagem.',
  target: 'field:prompt', action: 'key', key: 'Enter', success: 'A resposta apareceu na conversa.',
};
const copyAnswer: SimStep = {
  instruction: 'Clica em **Copiar**, por baixo da última resposta.',
  hint: 'Procura o ícone com dois quadrados sobrepostos.',
  target: 'btn:copy', action: 'click', success: 'Já podes colar o texto noutra aplicação.',
};
const newChat: SimStep = {
  instruction: 'Abre um **Novo chat**.',
  hint: 'O ícone com um lápis fica no menu do lado esquerdo.',
  target: 'btn:newchat', action: 'click', success: 'Uma conversa nova começa numa página vazia.',
};

export const ai: SimScenario[] = [
  {
    id: 'ai-1', app: 'ai', difficulty: 1,
    title: 'Fazer a primeira pergunta ao ChatGPT',
    goal: 'Escreve uma pergunta e encontra a resposta na conversa.',
    help: [CHATGPT_HELP],
    steps: [writePrompt('Olá, podes ajudar-me?'), sendPrompt],
  },
  {
    id: 'ai-2', app: 'ai', difficulty: 1,
    title: 'Pedir uma ideia ao Gemini',
    goal: 'Experimenta escrever um pedido no Gemini.',
    data: { provider: 'gemini' },
    help: [GEMINI_HELP],
    steps: [writePrompt('Dá-me uma ideia para o jantar.'), sendPrompt],
  },
  {
    id: 'ai-3', app: 'ai', difficulty: 2,
    title: 'Enviar um pedido com o teclado',
    goal: 'Escreve uma pergunta e envia-a com a tecla Enter.',
    help: [CHATGPT_HELP],
    steps: [writePrompt('Dá-me uma ideia simples para o jantar.'), pressEnter],
  },
  {
    id: 'ai-4', app: 'ai', difficulty: 2,
    title: 'Pedir e copiar a resposta',
    goal: 'Pede um poema. Depois copia-o para o poderes usar noutra aplicação.',
    help: [CHATGPT_HELP],
    steps: [writePrompt('Escreve um poema curto.'), sendPrompt, copyAnswer],
  },
  {
    id: 'ai-5', app: 'ai', difficulty: 1,
    title: 'Começar uma conversa nova',
    goal: 'Aprende a começar outro assunto numa conversa nova.',
    help: [CHATGPT_HELP],
    steps: [writePrompt('Olá'), sendPrompt, newChat],
  },
  {
    id: 'ai-6', app: 'ai', difficulty: 2,
    title: 'Escrever um email com ajuda',
    goal: 'Pede um email de parabéns e copia o resultado.',
    help: [PROMPT_HELP],
    steps: [writePrompt('Ajuda-me a escrever um email de parabéns para o meu neto.'), sendPrompt, copyAnswer],
  },
  {
    id: 'ai-7', app: 'ai', difficulty: 2,
    title: 'Pedir uma explicação simples',
    goal: 'Diz ao assistente como queres que explique o assunto.',
    help: [PROMPT_HELP],
    steps: [writePrompt('Explica o que é a inteligência artificial em palavras simples.'), sendPrompt],
  },
  {
    id: 'ai-8', app: 'ai', difficulty: 2,
    title: 'Fazer uma pergunta ao Copilot',
    goal: 'Pede ao Copilot ajuda com uma tarefa do dia a dia.',
    data: { provider: 'copilot' },
    help: [COPILOT_HELP],
    steps: [writePrompt('Como passo fotografias do telemóvel para o computador?'), sendPrompt],
  },
  {
    id: 'ai-9', app: 'ai', difficulty: 3,
    title: 'Escrever, copiar e recomeçar',
    goal: 'Pede ajuda para escrever um email de agradecimento. Copia-o e começa uma conversa nova.',
    help: [PROMPT_HELP],
    steps: [writePrompt('Ajuda-me a escrever um email de agradecimento.'), sendPrompt, copyAnswer, newChat],
  },
  {
    id: 'ai-10', app: 'ai', difficulty: 3,
    title: 'Continuar uma conversa',
    goal: 'Depois da primeira resposta, faz outra pergunta na mesma conversa.',
    help: [PROMPT_HELP],
    steps: [
      writePrompt('Dá-me uma ideia para o jantar.'),
      sendPrompt,
      writePrompt('E uma sobremesa?'),
      sendPrompt,
      copyAnswer,
    ],
  },
  {
    id: 'ai-11', app: 'ai', difficulty: 3,
    title: 'Planeamento de jantar completo no Gemini',
    goal: 'Pede ao Gemini uma ideia para o jantar, pede depois uma sobremesa e copia a receita.',
    data: { provider: 'gemini' },
    help: [GEMINI_HELP, PROMPT_HELP],
    steps: [
      writePrompt('Dá-me uma ideia para o jantar.'),
      pressEnter,
      writePrompt('E uma sobremesa?'),
      sendPrompt,
      copyAnswer,
    ],
  },
  {
    id: 'ai-12', app: 'ai', difficulty: 3,
    title: 'Ajuda técnica no Copilot: perguntar, copiar e limpar',
    goal: 'Pergunta ao Copilot como passar fotografias do telemóvel, copia os passos e inicia nova conversa.',
    data: { provider: 'copilot' },
    help: [COPILOT_HELP, PROMPT_HELP],
    steps: [
      writePrompt('Como passo fotografias do telemóvel para o computador?'),
      pressEnter,
      copyAnswer,
      newChat,
    ],
  },
  {
    id: 'ai-13', app: 'ai', difficulty: 3,
    title: 'Escrever dois emails em conversas separadas',
    goal: 'Pede um email de parabéns, copia-o, abre um Novo chat e pede um email de agradecimento.',
    help: [CHATGPT_HELP, PROMPT_HELP],
    steps: [
      writePrompt('Ajuda-me a escrever um email de parabéns para o meu neto.'),
      sendPrompt,
      copyAnswer,
      newChat,
      writePrompt('Ajuda-me a escrever um email de agradecimento.'),
      pressEnter,
      copyAnswer,
    ],
  },
  {
    id: 'ai-14', app: 'ai', difficulty: 3,
    title: 'Pedir poema no Gemini e usar atalho Enter',
    goal: 'Cria um poema curto no Gemini usando Enter, copia o texto e começa nova conversa.',
    data: { provider: 'gemini' },
    help: [GEMINI_HELP],
    steps: [
      writePrompt('Escreve um poema curto.'),
      pressEnter,
      copyAnswer,
      newChat,
    ],
  },
  {
    id: 'ai-15', app: 'ai', difficulty: 3,
    title: 'Aprender um conceito e mudar de assunto',
    goal: 'Pede uma explicação sobre inteligência artificial, copia-a, abre um Novo chat e pede uma ideia de jantar.',
    help: [CHATGPT_HELP, PROMPT_HELP],
    steps: [
      writePrompt('Explica o que é a inteligência artificial em palavras simples.'),
      pressEnter,
      copyAnswer,
      newChat,
      writePrompt('Dá-me uma ideia para o jantar.'),
      sendPrompt,
      copyAnswer,
    ],
  },
];
