@AGENTS.md

# quiz-caldeira — Contexto do Projeto

## Links
- **GitHub:** https://github.com/Wellychon/quiz-caldeira (público)
- **Vercel (produção):** https://quiz-caldeira.vercel.app

## Stack
- Next.js 16.2.6 · App Router · React 19
- Supabase (PostgreSQL) com service role key — client em `src/lib/db.ts`
- Tailwind CSS v4 com `@layer utilities`
- Auth própria via cookie `qc_session` (`src/lib/auth.ts` com `cache()`)
- Vercel Analytics (`@vercel/analytics`) — pageviews, device, país

## Paleta de cores
- Verde `#00D115` — brand, header, btn-primary → **sempre `text-black` sobre verde**
- Roxo `#743BFF` — btn-brand, barra de progresso, tab ativa
- Rosa `#FF47ED` — dificuldade "difícil", warnings

## Scoring
- PESO = { facil:2, medio:3, dificil:5 }
- MIX = { facil:4, medio:4, dificil:2 } — 10 perguntas por quiz
- PONTOS_MAX = 30 (5 etapas ativas × 30 = 150 no total)
- Ranking conta só a 1ª tentativa finalizada por etapa (não o melhor) — evita gaming via feedback imediato + tentativas ilimitadas

## Seed de perguntas
- `node seed/load-perguntas.mjs <file.json> <etapa_id>`
- Formato JSON: `{dificuldade, enunciado, alternativas: string[4], correta: 0-3, explicacao}`
- Seeds prontos: etapas 4, 5, 6 em `seed/`

## Etapas (2026-06-15)
- 1: Boas-vindas (sem quiz, ativa)
- 2: Fundamentos (quiz, ativa)
- 3–6: perguntas em seed, precisam de `seed/update-etapas.sql` no Supabase para ativar
- 7–10: Git, Python AI, SQLite, Redes (criadas, sem perguntas ainda)

## Features implementadas
- Rate limiting nas rotas de auth e quiz (`src/lib/rate-limit.ts`)
- Página de desempenho do participante (`/desempenho`)
- Reset de senha pelo admin (`/admin/inscritos`)
- Cache de auth + queries paralelas + loading skeletons
- `SECURITY.md` na raiz
