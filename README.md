# TechBuddy

Plataforma de aprendizagem digital, em Português de Portugal, para quem está a aprender a usar o computador. Lições curtas, quizzes e **simulações realistas** (Outlook, Chrome, Word, Excel, Facebook…) onde a pessoa pratica com o seu próprio nome, sem medo de estragar nada.

- 13 módulos, 38 lições e um glossário
- Treino prático com simulações guiadas, passo a passo
- Página de Perguntas com pesquisa nas lições, treinos e glossário e conversa com o assistente (OpenAI)
- Progresso guardado no próprio browser: sem contas e sem base de dados
- Instalável como app (PWA), com tema claro e escuro

## Stack

[Next.js 16](https://nextjs.org) (App Router) · React 19 · TypeScript · Tailwind CSS · shadcn/ui · Framer Motion

As páginas são geradas estaticamente. A única parte de servidor é `/api/help`, que faz de proxy para a OpenAI.

## Começar

Requisitos: Node.js 20.9 ou mais recente.

```bash
npm install
cp .env.example .env.local   # e preenche OPENAI_API_KEY
npm run dev                  # http://localhost:3000
```

Sem `OPENAI_API_KEY`, a pesquisa no curso continua disponível. A conversa com o assistente e o botão «Preciso de ajuda» precisam da chave. O assistente tem um limite de 30 pedidos por endereço IP e por 10 minutos, mantido em memória em cada instância do servidor.

### Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `OPENAI_API_KEY` | para a ajuda | Chave da API da OpenAI |
| `OPENAI_MODEL` | não | Modelo a usar (por defeito `gpt-5.4-mini`) |
| `NEXT_PUBLIC_SITE_URL` | em produção | URL pública, para metadados, sitemap e robots. Na Vercel é detectada automaticamente. |

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm start` | Serve o build de produção |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, sem gerar ficheiros |
| `npm run check` | Lint e typecheck (o mesmo que a CI corre) |

## Estrutura

```
app/                      Rotas (App Router)
  page.tsx                Início: lista de módulos e progresso
  perguntas/              Pesquisa no curso e conversa com o assistente
  modulo/[slug]/          Página do módulo
    licao/[lessonSlug]/   Lição e quiz
    treino/               Simulações do módulo
  api/help/               Assistente IA (proxy para a OpenAI, em streaming)
content/                  Conteúdo do curso
  modules/<slug>.ts       Um ficheiro por módulo: lições, secções e quiz
  glossary.ts             Termos do glossário
  index.ts                getModules(), getModule(), getLesson()
lib/sim/                  Cenários das simulações (dados e tipos)
components/techbuddy/     Componentes da app
  sim/                    Motor de simulação e uma "surface" por aplicação
components/ui/            Primitivos shadcn/ui
hooks/                    useProgress, useProfile, useMounted
lib/local-store.ts        Estado partilhado guardado em localStorage
docs/STYLE_GUIDE.md       Guia de estilo
```

## Adicionar conteúdo

**Uma lição nova:** acrescenta um objecto a `lessons` em `content/modules/<modulo>.ts`. O TypeScript valida a forma. A página é gerada automaticamente.

**Um módulo novo:** cria `content/modules/<slug>.ts` (copia um existente) e regista-o em `content/modules/index.ts`. A ordem dessa lista é a ordem no início.

**Uma simulação nova:** acrescenta um cenário em `lib/sim/data/<app>.ts` (ou em `lib/sim/scenarios.ts`). Cada passo indica o `target` (id do elemento na surface) e a `action` esperada.

O texto suporta `**negrito**`, `*itálico*` e quebras de linha com `\n`.

## Deploy

Pensado para a [Vercel](https://vercel.com): importa o repositório e define `OPENAI_API_KEY`. Corre em qualquer alojamento Node com `npm run build && npm start`.
