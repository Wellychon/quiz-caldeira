import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { compareSenha, getUsuario, hashSenha } from "@/lib/auth";

const Schema = z.object({
  senhaAtual: z.string().min(1),
  novaSenha: z.string().min(6).max(100),
});

export async function POST(req: Request) {
  const u = await getUsuario();
  if (!u) return NextResponse.json({ erro: "Não autenticado" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ erro: "Dados inválidos" }, { status: 400 });

  const { data: row } = await db.from("usuarios").select("senha_hash").eq("id", u.id).single();
  if (!row) return NextResponse.json({ erro: "Usuário não encontrado" }, { status: 404 });
  const ok = await compareSenha(parsed.data.senhaAtual, row.senha_hash);
  if (!ok) return NextResponse.json({ erro: "Senha atual incorreta" }, { status: 401 });

  const novoHash = await hashSenha(parsed.data.novaSenha);
  await db.from("usuarios").update({ senha_hash: novoHash, precisa_trocar_senha: false }).eq("id", u.id);
  return NextResponse.json({ ok: true });
}
