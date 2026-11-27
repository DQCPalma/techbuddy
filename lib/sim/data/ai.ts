import type { SimScenario } from '../types';

// FERRAMENTAS DE IA — 10 cenários reais, do mais básico ao mais difícil.
export const ai: SimScenario[] = [
  {
    id: 'ai-1', app: 'ai', difficulty: 1,
    title: 'Fazer a primeira pergunta',
    goal: 'Vais falar com o assistente de IA. É como enviar uma mensagem.',
    steps: [
      { instruction: 'Clica na caixa de baixo e escreve: **Olá, podes ajudar-me?**', hint: 'A caixa branca no fundo onde diz "Escreve aqui a tua pergunta".', target: 'field:prompt', action: 'type', expectText: 'ajudar', success: 'Pergunta escrita.' },
      { instruction: 'Clica no botão **Enviar** (a seta).', hint: 'O botão redondo roxo à direita da caixa.', target: 'btn:send', action: 'click', success: 'O assistente já te respondeu! Vê a resposta em cima.' },
    ],
  },
  {
    id: 'ai-2', app: 'ai', difficulty: 1,
    title: 'Usar uma sugestão',
    goal: 'O assistente dá-te ideias prontas. Experimenta uma.',
    steps: [
      { instruction: 'Clica na sugestão **Ideia para o jantar**.', hint: 'Um dos botões com ideias, no meio do ecrã.', target: 'chip:c2', action: 'click', success: 'A pergunta ficou escrita por ti.' },
      { instruction: 'Clica em **Enviar** (a seta).', hint: 'O botão redondo roxo à direita da caixa.', target: 'btn:send', action: 'click', success: 'O assistente deu-te uma ideia para o jantar!' },
    ],
  },
  {
    id: 'ai-3', app: 'ai', difficulty: 2,
    title: 'Pedir uma ideia',
    goal: 'Pede ao assistente uma ideia escrevendo tu a pergunta.',
    steps: [
      { instruction: 'Escreve na caixa: **Uma ideia para o jantar**', hint: 'A caixa branca no fundo.', target: 'field:prompt', action: 'type', expectText: 'jantar', success: 'Pergunta escrita.' },
      { instruction: 'Clica em **Enviar**.', hint: 'O botão roxo com a seta.', target: 'btn:send', action: 'click', success: 'O assistente respondeu!' },
    ],
  },
  {
    id: 'ai-4', app: 'ai', difficulty: 2,
    title: 'Pedir e copiar a resposta',
    goal: 'Pede um poema e depois copia a resposta para a usares noutro sítio.',
    steps: [
      { instruction: 'Escreve: **Escreve um poema curto**', hint: 'A caixa branca no fundo.', target: 'field:prompt', action: 'type', expectText: 'poema', success: 'Pedido escrito.' },
      { instruction: 'Clica em **Enviar**.', hint: 'O botão roxo com a seta.', target: 'btn:send', action: 'click', success: 'O assistente escreveu um poema!' },
      { instruction: 'Clica em **Copiar** por baixo da resposta.', hint: 'O botãozinho "Copiar" por baixo da mensagem do assistente.', target: 'btn:copy', action: 'click', success: 'Copiaste! Agora podes colar o poema onde quiseres.' },
    ],
  },
  {
    id: 'ai-5', app: 'ai', difficulty: 1,
    title: 'Começar uma conversa nova',
    goal: 'Depois de falares, aprende a começar uma conversa do zero.',
    steps: [
      { instruction: 'Escreve: **Olá**', hint: 'A caixa branca no fundo.', target: 'field:prompt', action: 'type', expectText: 'ola', success: 'Escrito.' },
      { instruction: 'Clica em **Enviar**.', hint: 'O botão roxo com a seta.', target: 'btn:send', action: 'click', success: 'O assistente respondeu!' },
      { instruction: 'Agora clica em **Conversa nova** para recomeçar.', hint: 'O botão "Conversa nova" no canto superior direito.', target: 'btn:newchat', action: 'click', success: 'Começaste uma conversa nova, limpa.' },
    ],
  },
  {
    id: 'ai-6', app: 'ai', difficulty: 2,
    title: 'Escrever um email com ajuda',
    goal: 'Usa a sugestão para escrever um email de parabéns e copia o resultado.',
    steps: [
      { instruction: 'Clica na sugestão **Escrever um email de parabéns**.', hint: 'Um dos botões de ideias, no meio do ecrã.', target: 'chip:c1', action: 'click', success: 'O pedido ficou escrito por ti.' },
      { instruction: 'Clica em **Enviar**.', hint: 'O botão roxo com a seta.', target: 'btn:send', action: 'click', success: 'O assistente escreveu o email!' },
      { instruction: 'Clica em **Copiar** por baixo da resposta.', hint: 'O botão "Copiar" por baixo da mensagem.', target: 'btn:copy', action: 'click', success: 'Copiaste o email! Já o podes colar no teu correio.' },
    ],
  },
  {
    id: 'ai-7', app: 'ai', difficulty: 2,
    title: 'Pedir para explicar algo',
    goal: 'Pede ao assistente que te explique uma coisa de forma simples.',
    steps: [
      { instruction: 'Clica na sugestão **Explicar uma palavra**.', hint: 'Um dos botões de ideias, no meio do ecrã.', target: 'chip:c3', action: 'click', success: 'O pedido ficou escrito.' },
      { instruction: 'Clica em **Enviar**.', hint: 'O botão roxo com a seta.', target: 'btn:send', action: 'click', success: 'O assistente explicou de forma simples!' },
    ],
  },
  {
    id: 'ai-8', app: 'ai', difficulty: 2,
    title: 'Fazer uma pergunta do dia a dia',
    goal: 'Pergunta ao assistente uma dúvida simples do dia a dia.',
    steps: [
      { instruction: 'Escreve: **O que é bom para a tosse?**', hint: 'A caixa branca no fundo.', target: 'field:prompt', action: 'type', expectText: 'tosse', success: 'Pergunta escrita.' },
      { instruction: 'Clica em **Enviar**.', hint: 'O botão roxo com a seta.', target: 'btn:send', action: 'click', success: 'O assistente respondeu! (Lembra-te: para assuntos de saúde, confirma sempre com o teu médico.)' },
    ],
  },
  {
    id: 'ai-9', app: 'ai', difficulty: 3,
    title: 'Escrever, copiar e recomeçar',
    goal: 'Pede ajuda para um email de agradecimento, copia-o e começa uma conversa nova.',
    steps: [
      { instruction: 'Escreve: **Ajuda-me a escrever um email de agradecimento**', hint: 'A caixa branca no fundo.', target: 'field:prompt', action: 'type', expectText: 'agradecimento', success: 'Pedido escrito.' },
      { instruction: 'Clica em **Enviar**.', hint: 'O botão roxo com a seta.', target: 'btn:send', action: 'click', success: 'O assistente escreveu o email!' },
      { instruction: 'Clica em **Copiar** por baixo da resposta.', hint: 'O botão "Copiar" por baixo da mensagem.', target: 'btn:copy', action: 'click', success: 'Copiado!' },
      { instruction: 'Clica em **Conversa nova** para terminar.', hint: 'O botão "Conversa nova" no canto superior direito.', target: 'btn:newchat', action: 'click', success: 'Excelente! Já fazes tudo com o assistente.' },
    ],
  },
  {
    id: 'ai-10', app: 'ai', difficulty: 3,
    title: 'Conversar e continuar a conversa',
    goal: 'Faz um pedido, vê a resposta e continua a conversa com outra pergunta.',
    steps: [
      { instruction: 'Clica na sugestão **Ideia para o jantar**.', hint: 'Um dos botões de ideias, no meio do ecrã.', target: 'chip:c2', action: 'click', success: 'O pedido ficou escrito.' },
      { instruction: 'Clica em **Enviar**.', hint: 'O botão roxo com a seta.', target: 'btn:send', action: 'click', success: 'O assistente deu uma ideia!' },
      { instruction: 'Continua a conversa. Escreve: **E uma sobremesa?**', hint: 'A caixa branca no fundo, que agora está vazia de novo.', target: 'field:prompt', action: 'type', expectText: 'sobremesa', success: 'Nova pergunta escrita.' },
      { instruction: 'Clica em **Enviar**.', hint: 'O botão roxo com a seta.', target: 'btn:send', action: 'click', success: 'O assistente respondeu outra vez!' },
      { instruction: 'Clica em **Copiar** na última resposta.', hint: 'O botão "Copiar" por baixo da última mensagem.', target: 'btn:copy', action: 'click', success: 'Fantástico! Já consegues conversar à vontade com a IA.' },
    ],
  },
];
