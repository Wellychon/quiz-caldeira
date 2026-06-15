-- ============================================================
-- Quiz Caldeira — corrige estrutura de etapas para 2–6
-- Execute no SQL Editor do Supabase
-- ============================================================

-- 1. Remover etapas extras (7–10) criadas pelo update-etapas.sql anterior
DELETE FROM etapas WHERE id IN (7, 8, 9, 10);

-- 2. Corrigir títulos/descrições das etapas 2–6
UPDATE etapas SET
  titulo    = 'Etapa 2 — Pensamento Computacional',
  descricao = 'Lógica, algoritmos e fundamentos do pensamento computacional.',
  tem_quiz  = true,
  ativa     = true
WHERE id = 2;

UPDATE etapas SET
  titulo    = 'Etapa 3 — Git, Python com Dados e Python para Dados',
  descricao = 'Controle de versão com Git e GitHub, Python aplicado a dados e análise com pandas.',
  tem_quiz  = true,
  ativa     = true
WHERE id = 3;

UPDATE etapas SET
  titulo    = 'Etapa 4 — Python AI',
  descricao = 'Python para Inteligência Artificial: APIs de LLM, prompts, embeddings e automações.',
  tem_quiz  = true,
  ativa     = true
WHERE id = 4;

UPDATE etapas SET
  titulo    = 'Etapa 5 — Trabalhando com Dados e Data Storytelling',
  descricao = 'Análise e visualização de dados, narrativa com dados e SQLite.',
  tem_quiz  = true,
  ativa     = true
WHERE id = 5;

UPDATE etapas SET
  titulo    = 'Etapa 6 — Scrum e Redes e Protocolos',
  descricao = 'Metodologia ágil Scrum, fundamentos de redes, TCP/IP e HTTP.',
  tem_quiz  = true,
  ativa     = true
WHERE id = 6;
