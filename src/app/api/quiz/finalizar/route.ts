import { NextResponse } from "next/server";
import { z } from "zod";
import { requireUsuario } from "@/lib/auth";
import { db } from "@/lib/db";
import { PESO } from "@/lib/quiz";

const Schema = z.object({
  tentativaId: z.string().uuid(),
  respostas: z.array(z.number().int().min(0).max(3)),
});

export async function POST(req: Request) {
  const u = await requireUsuario().catch(() => null);
  if (!u) return NextResponse.json({ erro: "Não autenticado" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ erro: "Dados inválidos" }, { status: 400 });

  const { data: tent } = await db.from("tentativas").select("*").eq("id", parsed.data.tentativaId).maybeSingle();
  if (!tent || tent.usuario_id !== u.id) return NextResponse.json({ erro: "Tentativa não encontrada" }, { status: 404 });
  if (tent.finalizada) return NextResponse.json({ erro: "Já finalizada" }, { status: 400 });
  const duracaoMs = Date.now() - new Date(tent.iniciada_em).getTime();
  if (duracaoMs > 90 * 60 * 1000) return NextResponse.json({ erro: "Tempo expirado" }, { status: 410 });
  if (parsed.data.respostas.length !== tent.total) return NextResponse.json({ erro: "Quantidade de respostas inválida" }, { status: 400 });

  const { data: perguntas } = await db
    .from("perguntas")
    .select("id, correta, dificuldade")
    .in("id", tent.perguntas_ids);

  let pontos = 0, acertos = 0;
  (tent.perguntas_ids as string[]).forEach((pid, idx) => {
    const p = perguntas?.find((x) => x.id === pid);
    if (!p) return;
    if (parsed.data.respostas[idx] === p.correta) {
      acertos++;
      pontos += PESO[p.dificuldade as keyof typeof PESO] ?? 0;
    }
  });

  await db.from("tentativas").update({
    respostas: parsed.data.respostas,
    pontos, acertos,
    finalizada: true,
    finalizada_em: new Date().toISOString(),
  }).eq("id", tent.id);

  return NextResponse.json({ ok: true, pontos, acertos });
}
