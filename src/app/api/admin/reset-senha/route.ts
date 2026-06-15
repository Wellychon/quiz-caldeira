import { NextResponse } from "next/server";
import { z } from "zod";
import { randomBytes } from "crypto";
import { requireAdmin, hashSenha } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  await requireAdmin();
  const form = await req.formData();
  const parsed = z.string().uuid().safeParse(form.get("userId"));
  if (!parsed.success) return NextResponse.json({ erro: "userId inválido" }, { status: 400 });

  const senhaTemp = randomBytes(4).toString("hex"); // 8 chars hex aleatório
  const senha_hash = await hashSenha(senhaTemp);
  await db.from("usuarios").update({ senha_hash, precisa_trocar_senha: true }).eq("id", parsed.data);

  return NextResponse.json({ ok: true, senhaTemp });
}
