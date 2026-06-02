-- Quiz Caldeira — schema
-- Rode este arquivo no SQL Editor do Supabase (uma vez)

create extension if not exists "pgcrypto";

-- USUARIOS
create table if not exists usuarios (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text not null unique,
  senha_hash text not null,
  precisa_trocar_senha boolean not null default false,
  is_admin boolean not null default false,
  criado_em timestamptz not null default now()
);

-- SESSOES (cookie-based)
create table if not exists sessoes (
  token text primary key,
  usuario_id uuid not null references usuarios(id) on delete cascade,
  expira_em timestamptz not null,
  criado_em timestamptz not null default now()
);

-- ETAPAS
create table if not exists etapas (
  id int primary key,
  titulo text not null,
  descricao text,
  tem_quiz boolean not null default true,
  ativa boolean not null default true,
  ordem int not null
);

-- PERGUNTAS
create table if not exists perguntas (
  id uuid primary key default gen_random_uuid(),
  etapa_id int not null references etapas(id) on delete cascade,
  curso text,
  dificuldade text not null check (dificuldade in ('facil','medio','dificil')),
  enunciado text not null,
  alternativas jsonb not null,  -- ["a","b","c","d"]
  correta int not null check (correta between 0 and 3),
  explicacao text not null,
  criado_em timestamptz not null default now()
);
create index if not exists idx_perguntas_etapa on perguntas(etapa_id);
create index if not exists idx_perguntas_dif on perguntas(etapa_id, dificuldade);

-- TENTATIVAS
create table if not exists tentativas (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references usuarios(id) on delete cascade,
  etapa_id int not null references etapas(id) on delete cascade,
  perguntas_ids uuid[] not null,         -- ordem fixa
  respostas int[] not null default '{}', -- índice marcado por pergunta
  pontos int not null default 0,
  acertos int not null default 0,
  total int not null,
  finalizada boolean not null default false,
  iniciada_em timestamptz not null default now(),
  finalizada_em timestamptz
);
create index if not exists idx_tentativas_user on tentativas(usuario_id);
create index if not exists idx_tentativas_etapa on tentativas(etapa_id);

-- ETAPAS SEED
insert into etapas (id, titulo, descricao, tem_quiz, ativa, ordem) values
  (1,'Boas-vindas','Bem-vindo ao quiz da turma de IA & Dados do Geração Caldeira.',false,true,1),
  (2,'Etapa 2 — Fundamentos','Começando em Programação, Inteligência Emocional, Aprender a Aprender, Pensamento Computacional',true,true,2),
  (3,'Etapa 3 — Python com Dados',null,true,false,3),
  (4,'Etapa 4 — Trabalhando com Dados',null,true,false,4),
  (5,'Etapa 5 — Data Storytelling',null,true,false,5),
  (6,'Etapa 6 — Scrum',null,true,false,6)
on conflict (id) do nothing;
