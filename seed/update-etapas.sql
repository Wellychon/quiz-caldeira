-- ============================================================
-- Quiz Caldeira — atualizações de etapas
-- Execute no SQL Editor do Supabase
-- ============================================================

-- 1. Ativar etapas 3–6
UPDATE etapas SET ativa = true WHERE id IN (3, 4, 5, 6);

-- 2. Inserir novas etapas (7–10)
INSERT INTO etapas (id, titulo, descricao, tem_quiz, ativa, ordem) VALUES
  (7, 'Etapa 7 — Git e GitHub',        'Controle de versão, repositórios, branches, pull requests e colaboração.', true, true, 7),
  (8, 'Etapa 8 — Python AI',            'Uso de Python para IA: bibliotecas, modelos, prompts e automações.', true, true, 8),
  (9, 'Etapa 9 — SQLite Online',        'Banco de dados relacional, consultas SQL e integração com Python.', true, true, 9),
  (10,'Etapa 10 — Redes e Protocolos', 'Fundamentos de redes, TCP/IP, HTTP, APIs e segurança básica.', true, true, 10)
ON CONFLICT (id) DO UPDATE SET
  titulo   = EXCLUDED.titulo,
  descricao = EXCLUDED.descricao,
  tem_quiz = EXCLUDED.tem_quiz,
  ativa    = EXCLUDED.ativa,
  ordem    = EXCLUDED.ordem;

-- ============================================================
-- RESET DE RANKING (CUIDADO — IRREVERSÍVEL)
-- Descomente a linha abaixo apenas quando quiser zerar tudo
-- ============================================================
-- DELETE FROM tentativas;
