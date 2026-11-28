// TechBuddy assistant: proxies questions to OpenAI and streams the answer back
// as plain text. Used by the "Preciso de ajuda" button (one question + the
// lesson context) and by the /perguntas page (a whole conversation).

import { getModules } from '@/content';

const OPENAI_URL = process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1/chat/completions';
const MODEL = process.env.OPENAI_MODEL || 'gpt-5.4-mini';
const MAX_MESSAGE = 1000;
const MAX_CONTEXT = 500;
const MAX_TURNS = 12;

// Simple per-IP limit. In-memory, so it is per server instance: enough to stop
// casual abuse of the OpenAI key, not a hard quota.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 30;
const MAX_CLIENTS = 5000;
const hits = new Map<string, { count: number; expiresAt: number }>();
let nextCleanup = 0;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  if (now >= nextCleanup) {
    for (const [client, entry] of hits) {
      if (entry.expiresAt <= now) hits.delete(client);
    }
    nextCleanup = now + 60_000;
  }
  const entry = hits.get(ip);
  if (entry && entry.expiresAt > now) {
    if (entry.count >= LIMIT) return true;
    entry.count++;
    return false;
  }
  if (!entry && hits.size >= MAX_CLIENTS) return true;
  hits.set(ip, { count: 1, expiresAt: now + WINDOW_MS });
  return false;
}

const COURSE = getModules()
  .map((m) => `- ${m.title}: ${m.lessons.map((l) => l.title).join('; ')}`)
  .join('\n');

const SYSTEM_PROMPT = `Tu és o TechBuddy, um assistente digital muito simpático e paciente que ajuda pessoas mais velhas a aprender a usar o computador, o telemóvel e a internet.

Regras:
- Responde SEMPRE em Português de Portugal (nunca do Brasil): "ecrã", "ficheiro", "transferir", "rato", "telemóvel", "utilizador".
- Usa linguagem simples e frases curtas. Explica como se falasses com alguém que está a aprender.
- Quando explicares como fazer algo, usa passos numerados, um gesto por passo, e diz exatamente onde clicar e com que botão do rato.
- Usa os nomes reais dos botões e menus em Português de Portugal (ex.: "Mudar o nome", "Guardar como", "Transferências").
- Usa emojis com moderação. Nunca sejas condescendente.
- Segurança: nunca peças palavras-passe, códigos, PIN ou dados bancários. Se a pessoa descrever algo suspeito (SMS, chamada ou email a pedir dados ou pagamentos), avisa claramente que pode ser burla.
- Se não souberes, diz que não sabes. Não inventes.
- Não uses Markdown (nada de asteriscos ou cardinais): escreve texto simples, com quebras de linha.

O curso TechBuddy tem estes módulos e lições. Quando fizer sentido, sugere a lição certa pelo nome:
${COURSE}`;

type ChatMessage = { role: 'user' | 'assistant'; content: string };

function record(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

function parseMessages(body: Record<string, unknown>): ChatMessage[] | null {
  if (Array.isArray(body.messages)) {
    const messages: ChatMessage[] = [];
    for (const value of body.messages.slice(-MAX_TURNS) as unknown[]) {
      const message = record(value);
      const role = message?.role;
      if ((role !== 'user' && role !== 'assistant') || typeof message?.content !== 'string') return null;
      const content = message.content.trim().slice(0, role === 'user' ? MAX_MESSAGE : MAX_MESSAGE * 4);
      if (!content) return null;
      messages.push({ role, content });
    }
    return messages.at(-1)?.role === 'user' ? messages : null;
  }
  const question = typeof body.question === 'string' ? body.question.trim().slice(0, MAX_MESSAGE) : '';
  return question ? [{ role: 'user', content: question }] : null;
}

export async function POST(req: Request) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    console.error('OPENAI_API_KEY is not set');
    return new Response('O assistente não está configurado.', { status: 503 });
  }

  const body = record(await req.json().catch(() => null));
  if (!body) return new Response('Pedido inválido', { status: 400 });
  const messages = parseMessages(body);
  if (!messages) return new Response('Pergunta em falta', { status: 400 });
  const context = typeof body.context === 'string' ? body.context.trim().slice(0, MAX_CONTEXT) : '';

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim().slice(0, 64) || 'local';
  if (rateLimited(ip)) {
    return new Response('Fizeste muitas perguntas seguidas. Espera uns minutos e tenta de novo.', { status: 429 });
  }

  const isCustomProvider = Boolean(process.env.OPENAI_BASE_URL);
  const payload: Record<string, unknown> = {
    model: MODEL,
    messages: [{ role: 'system', content: context ? `${SYSTEM_PROMPT}\n\nO aluno está agora em: ${context}` : SYSTEM_PROMPT }, ...messages],
    stream: true,
    ...(isCustomProvider ? { max_tokens: 2000 } : { reasoning_effort: 'low', max_completion_tokens: 2000 }),
  };

  const upstream = await fetch(OPENAI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify(payload),
    signal: req.signal,
  }).catch((err) => {
    console.error('OpenAI request failed:', err);
    return null;
  });

  if (!upstream?.ok || !upstream.body) {
    if (upstream) console.error('OpenAI API error:', upstream.status, upstream.headers.get('x-request-id'));
    return new Response('Erro ao contactar o assistente', { status: 502 });
  }

  // Convert OpenAI's SSE stream (`data: {...}` lines) into plain text deltas.
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = '';
  function writeDelta(line: string, controller: TransformStreamDefaultController<Uint8Array>) {
    if (!line.startsWith('data:')) return;
    const data = line.slice(5).trim();
    if (!data || data === '[DONE]') return;
    let delta: unknown;
    try {
      delta = JSON.parse(data)?.choices?.[0]?.delta?.content;
    } catch {
      return;
    }
    if (typeof delta === 'string' && delta) controller.enqueue(encoder.encode(delta));
  }
  const toText = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      buffer += decoder.decode(chunk, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() ?? '';
      for (const line of lines) writeDelta(line, controller);
    },
    flush(controller) {
      writeDelta(buffer + decoder.decode(), controller);
    },
  });

  return new Response(upstream.body.pipeThrough(toText), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
