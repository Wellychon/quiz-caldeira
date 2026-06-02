import { NextResponse } from "next/server";
import Papa from "papaparse";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET(req: Request) {
  await requireAdmin();
  const etapaId = Number(new URL(req.url).searchParams.get("etapa") ?? 0);
  let q = db.from("perguntas").select("enunciado, alternativas, correta, explicacao, dificuldade, etapa_id");
  if (etapaId) q = q.eq("etapa_id", etapaId);
  const { data } = await q;
  const rows = (data ?? []).map((p) => [
    p.enunciado,
    ...(p.alternativas as string[]),
    p.correta,
    p.explicacao,
    p.dificuldade,
  ]);
  const csv = Papa.unparse({
    fields: ["enunciado", "alt1", "alt2", "alt3", "alt4", "correta", "explicacao", "dificuldade"],
    data: rows,
  });
  return new NextResponse(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="perguntas-etapa-${etapaId || "todas"}.csv"`,
    },
  });
}
