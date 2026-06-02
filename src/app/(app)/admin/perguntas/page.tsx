import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import PerguntasAdmin from "./perguntas-admin";

export default async function PerguntasAdminPage({ searchParams }: { searchParams: Promise<{ etapa?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const etapaId = sp.etapa ? Number(sp.etapa) : 2;
  const { data: etapas } = await db.from("etapas").select("id, titulo, tem_quiz").order("ordem");
  const { data: perguntas } = await db
    .from("perguntas")
    .select("id, enunciado, alternativas, correta, explicacao, dificuldade, etapa_id")
    .eq("etapa_id", etapaId)
    .order("criada_em", { ascending: false });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Perguntas</h1>
        <div className="flex gap-2">
          <a href={`/api/admin/perguntas/export?etapa=${etapaId}`} className="btn">Exportar CSV</a>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {(etapas ?? []).filter((e) => e.tem_quiz).map((e) => (
          <Link key={e.id} href={`/admin/perguntas?etapa=${e.id}`} className={`btn ${etapaId === e.id ? "btn-primary" : ""}`}>
            Etapa {e.id}
          </Link>
        ))}
      </div>
      <PerguntasAdmin etapaId={etapaId} perguntas={perguntas ?? []} />
    </div>
  );
}
