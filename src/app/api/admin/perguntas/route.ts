import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const Schema = z.object({
  id: z.string().optional(),
  etapa_id: z.number().int(),
  enunciado: z.string().min(1),
  alternativas: z.array(z.string().min(1)).length(4),
  correta: z.number().int().min(0).max(3),
  explicacao: z.string().min(1),
  dificuldade: z.enum(["facil", "medio", "dificil"]),
});

export async function POST(req: Request) {
  await requireAdmin();
  const parsed = Schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ erro: "Dados inválidos" }, { status: 400 });
  const { id: _ignored, ...row } = parsed.data;
  void _ignored;
  const { error } = await db.from("perguntas").insert(row);
  if (error) return NextResponse.json({ erro: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function PUT(req: Request) {
  await requireAdmin();
  const parsed = Schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !parsed.data.id) return NextResponse.json({ erro: "Dados inválidos" }, { status: 400 });
  const { id, ...row } = parsed.data;
  const { error } = await db.from("perguntas").update(row).eq("id", id);
  if (error) return NextResponse.json({ erro: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  await requireAdmin();
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return NextResponse.json({ erro: "id requerido" }, { status: 400 });
  const { error } = await db.from("perguntas").delete().eq("id", id);
  if (error) return NextResponse.json({ erro: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
