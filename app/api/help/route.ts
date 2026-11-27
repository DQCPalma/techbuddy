// "Preciso de ajuda" assistant: proxies a question to OpenAI and streams
// the answer back to the browser as plain text.

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';
const MODEL = process.env.OPENAI_MODEL || 'gpt-5.4-mini';
const MAX_QUESTION = 1000;
const MAX_CONTEXT = 500;

const SYSTEM_PROMPT = `Tu és o TechBuddy, um assistente digital muito simpático e paciente que ajuda pessoas mais velhas a aprender a usar o computador. Responde SEMPRE em Português de Portugal (nunca Brasileiro). Usa linguagem muito simples, frases curtas, e explica tudo como se estivesses a falar com alguém que está a aprender. Usa emojis moderadamente para tornar a resposta mais amigável. Nunca sejas condescendente. Não uses Markdown: escreve texto simples.`;

export async function POST(req: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error('OPENAI_API_KEY is not set');
    return new Response('O assistente não está configurado.', { status: 503 });
  }

  let question: string;
  let context: string;
  try {
    const body = await req.json();
    question = String(body?.question ?? '').trim().slice(0, MAX_QUESTION);
    context = String(body?.context ?? '').trim().slice(0, MAX_CONTEXT);
  } catch {
    return new Response('Pedido inválido', { status: 400 });
  }
  if (!question) return new Response('Pergunta em falta', { status: 400 });

  const upstream = await fetch(OPENAI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: 'system', content: context ? `${SYSTEM_PROMPT}\n\nContexto da lição atual: ${context}` : SYSTEM_PROMPT },
        { role: 'user', content: question },
      ],
      stream: true,
      reasoning_effort: 'low',
      max_completion_tokens: 2000,
    }),
    signal: req.signal,
  }).catch((err) => {
    console.error('OpenAI request failed:', err);
    return null;
  });

  if (!upstream?.ok || !upstream.body) {
    if (upstream) console.error('OpenAI API error:', upstream.status, await upstream.text());
    return new Response('Erro ao contactar o assistente', { status: 502 });
  }

  // Convert OpenAI's SSE stream (`data: {...}` lines) into plain text deltas.
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';
  const toText = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      buffer += decoder.decode(chunk, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';
      for (const line of lines) {
        if (!line.startsWith('data: ')) continue;
        const data = line.slice(6).trim();
        if (data === '[DONE]') continue;
        try {
          const delta = JSON.parse(data)?.choices?.[0]?.delta?.content;
          if (delta) controller.enqueue(encoder.encode(delta));
        } catch {
          // Ignore keep-alives and partial lines.
        }
      }
    },
  });

  return new Response(upstream.body.pipeThrough(toText), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
