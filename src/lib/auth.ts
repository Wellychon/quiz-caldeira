import { cookies } from "next/headers";
import { cache } from "react";
import { randomBytes, createHash } from "crypto";
import bcrypt from "bcryptjs";
import { db } from "./db";

const COOKIE = "qc_session";
const DURACAO_DIAS = 30;

export function hashSenha(s: string) {
  return bcrypt.hash(s, 10);
}
export function compareSenha(s: string, hash: string) {
  return bcrypt.compare(s, hash);
}

function novoToken() {
  return createHash("sha256").update(randomBytes(32)).digest("hex");
}

export async function criarSessao(usuarioId: string) {
  const token = novoToken();
  const expira = new Date(Date.now() + DURACAO_DIAS * 24 * 60 * 60 * 1000);
  await db.from("sessoes").insert({ token, usuario_id: usuarioId, expira_em: expira.toISOString() });
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expira,
  });
}

export async function destruirSessao() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) await db.from("sessoes").delete().eq("token", token);
  jar.delete(COOKIE);
}

export type Usuario = {
  id: string;
  nome: string;
  email: string;
  is_admin: boolean;
  precisa_trocar_senha: boolean;
};

// cache() deduplica chamadas dentro do mesmo request — layout + página pagam 1 roundtrip só
export const getUsuario = cache(async (): Promise<Usuario | null> => {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return null;
  const { data } = await db
    .from("sessoes")
    .select("expira_em, usuario:usuario_id(id, nome, email, is_admin, precisa_trocar_senha)")
    .eq("token", token)
    .gt("expira_em", new Date().toISOString())
    .maybeSingle();
  if (!data?.usuario) return null;
  return data.usuario as unknown as Usuario;
});

export async function requireUsuario(): Promise<Usuario> {
  const u = await getUsuario();
  if (!u) throw new Error("UNAUTHENTICATED");
  return u;
}

export async function requireAdmin(): Promise<Usuario> {
  const u = await requireUsuario();
  if (!u.is_admin) throw new Error("FORBIDDEN");
  return u;
}
