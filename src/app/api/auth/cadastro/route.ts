import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { criarSessao, hashSenha } from "@/lib/auth";

const Schema = z.object({
  nome: z.string().min(2).max(80),
  email: z.string().email().toLowerCase(),
  senha: z.string().min(6).max(100),
});

const ADMIN_EMAILS = (process.env.ADMIN_EMAILS ?? "")
  .split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ erro: "Dados inválidos" }, { status: 400 });
  const { nome, email, senha } = parsed.data;

  const { data: existente } = await db.from("usuarios").select("id").eq("email", email).maybeSingle();
  if (existente) return NextResponse.json({ erro: "Email já cadastrado" }, { status: 409 });

  const senhaHash = await hashSenha(senha);
  const isAdmin = ADMIN_EMAILS.includes(email);
  const { data: novo, error } = await db
    .from("usuarios")
    .insert({ nome, email, senha_hash: senhaHash, is_admin: isAdmin })
    .select("id")
    .single();
  if (error || !novo) return NextResponse.json({ erro: "Falha ao cadastrar" }, { status: 500 });

  await criarSessao(novo.id);
  return NextResponse.json({ ok: true });
}
