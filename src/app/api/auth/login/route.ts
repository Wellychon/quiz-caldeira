import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { compareSenha, criarSessao } from "@/lib/auth";
import { checkRateLimit } from "@/lib/rate-limit";

const Schema = z.object({
  email: z.string().email().toLowerCase(),
  senha: z.string().min(1),
});

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "anon";
  if (!checkRateLimit(`login:${ip}`, 10, 15 * 60 * 1000)) {
    return NextResponse.json({ erro: "Muitas tentativas. Tente novamente em 15 minutos." }, { status: 429 });
  }

  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ erro: "Dados inválidos" }, { status: 400 });
  const { email, senha } = parsed.data;

  const { data: u } = await db
    .from("usuarios")
    .select("id, senha_hash, precisa_trocar_senha")
    .eq("email", email)
    .maybeSingle();
  if (!u) return NextResponse.json({ erro: "Email ou senha inválidos" }, { status: 401 });
  const ok = await compareSenha(senha, u.senha_hash);
  if (!ok) return NextResponse.json({ erro: "Email ou senha inválidos" }, { status: 401 });

  await criarSessao(u.id);
  return NextResponse.json({ ok: true, precisaTrocarSenha: u.precisa_trocar_senha });
}
