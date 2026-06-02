#!/usr/bin/env node
// Uso: SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node seed/load-perguntas.mjs seed/perguntas-etapa-2.json
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";

const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) { console.error("Falta SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY"); process.exit(1); }
const file = process.argv[2];
if (!file) { console.error("Uso: node seed/load-perguntas.mjs <arquivo.json>"); process.exit(1); }

const etapaId = Number(process.argv[3] ?? 2);
const db = createClient(url, key, { auth: { persistSession: false } });
const raw = JSON.parse(readFileSync(file, "utf8"));
const perguntas = raw.map((p) => ({
  etapa_id: etapaId,
  enunciado: p.enunciado,
  alternativas: p.alternativas,
  correta: p.correta,
  explicacao: p.explicacao,
  dificuldade: p.dificuldade,
}));
console.log(`Inserindo ${perguntas.length} perguntas na etapa ${etapaId}...`);

const chunk = 50;
let total = 0;
for (let i = 0; i < perguntas.length; i += chunk) {
  const batch = perguntas.slice(i, i + chunk);
  const { error } = await db.from("perguntas").insert(batch);
  if (error) { console.error(error); process.exit(1); }
  total += batch.length;
  console.log(`  ${total}/${perguntas.length}`);
}
console.log("OK");
