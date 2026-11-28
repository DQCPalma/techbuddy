'use client';

export type ChatMessage = { role: 'user' | 'assistant'; content: string };

/**
 * Ask the TechBuddy assistant (/api/help) and stream the answer.
 * `onText` receives the full answer so far. Returns the final answer, or
 * throws an Error whose message can be shown to the learner.
 */
export async function askAssistant(
  input: { messages: ChatMessage[]; context?: string } | { question: string; context?: string },
  onText: (textSoFar: string) => void,
  signal?: AbortSignal,
): Promise<string> {
  let res: Response;
  try {
    res = await fetch('/api/help', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
      signal,
    });
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error('Não foi possível ligar ao assistente. Verifica a ligação à internet.');
  }
  if (!res.ok || !res.body) {
    // 429 and 503 come with a message written for the learner.
    const msg = res.status === 429 || res.status === 503 ? await res.text() : '';
    throw new Error(msg || 'Desculpa, não consegui obter ajuda neste momento. Tenta novamente.');
  }
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let text = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    onText(text);
  }
  text += decoder.decode();
  if (!text.trim()) throw new Error('O assistente não devolveu uma resposta. Tenta novamente.');
  return text;
}
