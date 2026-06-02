import { NextResponse } from "next/server";
import { requireAdmin, hashSenha } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  await requireAdmin();
  const form = await req.formData();
  const userId = String(form.get("userId") ?? "");
  if (!userId) return NextResponse.json({ erro: "userId requerido" }, { status: 400 });
  const senha_hash = await hashSenha("desafio123");
  await db.from("usuarios").update({ senha_hash, precisa_trocar_senha: true }).eq("id", userId);
  return NextResponse.redirect(new URL("/admin/inscritos", req.url));
}
