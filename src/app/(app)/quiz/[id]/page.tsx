import { notFound } from "next/navigation";
import { requireUsuario } from "@/lib/auth";
import { db } from "@/lib/db";
import QuizClient from "./quiz-client";

export default async function QuizPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const u = await requireUsuario();

  const { data: tent } = await db.from("tentativas").select("*").eq("id", id).maybeSingle();
  if (!tent || tent.usuario_id !== u.id) notFound();

  const { data: perguntas } = await db
    .from("perguntas")
    .select("id, enunciado, alternativas, correta, explicacao, dificuldade")
    .in("id", tent.perguntas_ids);

  // ordena na ordem da tentativa
  const ordenadas = (tent.perguntas_ids as string[]).map((pid) =>
    (perguntas ?? []).find((p) => p.id === pid)
  ).filter(Boolean) as NonNullable<typeof perguntas>;

  return <QuizClient tentativa={tent} perguntas={ordenadas} />;
}
