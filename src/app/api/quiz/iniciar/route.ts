import { NextResponse } from "next/server";
import { requireUsuario } from "@/lib/auth";
import { db } from "@/lib/db";
import { MIX, TOTAL_PERGUNTAS, pegarN } from "@/lib/quiz";

export async function POST(req: Request) {
  const u = await requireUsuario().catch(() => null);
  if (!u) return NextResponse.redirect(new URL("/login", req.url));

  const url = new URL(req.url);
  const etapaId = Number(url.searchParams.get("etapa") ?? "0");
  const redir = url.searchParams.get("redirect") === "1";

  if (!etapaId) return NextResponse.json({ erro: "etapa requerida" }, { status: 400 });
  const { data: etapa } = await db.from("etapas").select("ativa,tem_quiz").eq("id", etapaId).maybeSingle();
  if (!etapa?.ativa || !etapa.tem_quiz) return NextResponse.json({ erro: "indisponível" }, { status: 400 });

  const ids: string[] = [];
  for (const [dif, n] of Object.entries(MIX)) {
    const { data: pool } = await db
      .from("perguntas")
      .select("id")
      .eq("etapa_id", etapaId)
      .eq("dificuldade", dif);
    const escolhidas = pegarN((pool ?? []).map((p) => p.id), n);
    ids.push(...escolhidas);
  }
  if (ids.length < TOTAL_PERGUNTAS) {
    return NextResponse.json({ erro: "Pool de perguntas insuficiente nesta etapa." }, { status: 400 });
  }

  const { data: tent, error } = await db
    .from("tentativas")
    .insert({
      usuario_id: u.id,
      etapa_id: etapaId,
      perguntas_ids: ids,
      respostas: new Array(ids.length).fill(-1),
      total: ids.length,
    })
    .select("id")
    .single();
  if (error || !tent) return NextResponse.json({ erro: "Falha ao iniciar" }, { status: 500 });

  if (redir) return NextResponse.redirect(new URL(`/quiz/${tent.id}`, req.url));
  return NextResponse.json({ tentativaId: tent.id });
}
