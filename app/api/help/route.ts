export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const { question, context } = await req.json();
    if (!question) return new Response('Pergunta em falta', { status: 400 });

    const systemPrompt = `Tu és o TechBuddy, um assistente digital muito simpático e paciente que ajuda pessoas mais velhas a aprender a usar o computador. Responde SEMPRE em Português de Portugal (nunca Brasileiro). Usa linguagem muito simples, frases curtas, e explica tudo como se estivesses a falar com alguém que está a aprender. Usa emojis moderadamente para tornar a resposta mais amigável. Nunca sejas condescendente.

${context ? `Contexto da lição atual: ${context}` : ''}`;

    const response = await fetch('https://apps.abacus.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ABACUSAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-5.4-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: question },
        ],
        stream: true,
        max_tokens: 800,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('LLM API error:', errText);
      return new Response('Erro ao contactar o assistente', { status: 502 });
    }

    const stream = new ReadableStream({
      async start(controller) {
        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        const encoder = new TextEncoder();
        try {
          while (true) {
            const { done, value } = await reader!.read();
            if (done) break;
            const chunk = decoder.decode(value);
            controller.enqueue(encoder.encode(chunk));
          }
        } catch (error) {
          console.error('Stream error:', error);
          controller.error(error);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error: any) {
    console.error('Help API error:', error);
    return new Response('Erro interno', { status: 500 });
  }
}
