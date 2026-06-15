import { NextResponse } from "next/server";
import Papa from "papaparse";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  await requireAdmin();
  const form = await req.formData();
  const file = form.get("file") as File | null;
  const etapaId = Number(form.get("etapaId") ?? 0);
  if (!file || !etapaId) return NextResponse.json({ erro: "file e etapaId requeridos" }, { status: 400 });
  if (file.size > 5 * 1024 * 1024) return NextResponse.json({ erro: "Arquivo muito grande (máx 5 MB)" }, { status: 413 });

  const text = await file.text();
  const { data, errors } = Papa.parse<string[]>(text, { skipEmptyLines: true });
  if (errors.length) return NextResponse.json({ erro: errors[0].message }, { status: 400 });

  const rows: Array<{
    etapa_id: number; enunciado: string; alternativas: string[]; correta: number; explicacao: string; dificuldade: string;
  }> = [];
  for (const r of data) {
    if (r.length < 8) continue;
    const [enunciado, a1, a2, a3, a4, correta, explicacao, dificuldade] = r;
    if (enunciado.toLowerCase() === "enunciado") continue;
    if (!["facil", "medio", "dificil"].includes(dificuldade)) continue;
    rows.push({
      etapa_id: etapaId,
      enunciado: enunciado.trim(),
      alternativas: [a1, a2, a3, a4].map((x) => x.trim()),
      correta: Math.max(0, Math.min(3, Number(correta))),
      explicacao: explicacao.trim(),
      dificuldade,
    });
  }
  if (!rows.length) return NextResponse.json({ erro: "Nenhuma linha válida" }, { status: 400 });
  const { error } = await db.from("perguntas").insert(rows);
  if (error) return NextResponse.json({ erro: error.message }, { status: 500 });
  return NextResponse.json({ ok: true, inseridas: rows.length });
}
