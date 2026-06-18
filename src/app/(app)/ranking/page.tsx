import { requireUsuario } from "@/lib/auth";
import { db } from "@/lib/db";

type Linha = { usuario_id: string; nome: string; pontos: number };

async function calcularRanking(etapaId?: number) {
  // JOIN para pegar nome do usuário na mesma query — sem segundo roundtrip
  let q = db
    .from("tentativas")
    .select("usuario_id, etapa_id, pontos, finalizada_em, usuario:usuario_id(nome)")
    .eq("finalizada", true)
    .order("finalizada_em", { ascending: true });
  if (etapaId) q = q.eq("etapa_id", etapaId);
  const { data } = await q;
  // Conta só a 1ª tentativa finalizada de cada etapa por usuário — evita que o usuário
  // erre de propósito pra ver o gabarito (feedback imediato) e refaça pra pontuar máximo.
  const primeira = new Map<string, { nome: string; porEtapa: Map<number, number> }>();
  for (const t of data ?? []) {
    const nome = (t.usuario as unknown as { nome: string } | null)?.nome ?? "—";
    const entry = primeira.get(t.usuario_id) ?? { nome, porEtapa: new Map() };
    if (!entry.porEtapa.has(t.etapa_id)) entry.porEtapa.set(t.etapa_id, t.pontos);
    primeira.set(t.usuario_id, entry);
  }
  return Array.from(primeira.entries())
    .map<Linha>(([uid, { nome, porEtapa }]) => ({
      usuario_id: uid,
      nome,
      pontos: Array.from(porEtapa.values()).reduce((a, b) => a + b, 0),
    }))
    .sort((a, b) => b.pontos - a.pontos);
}

const MEDALS = ["🥇", "🥈", "🥉"];

export default async function RankingPage({ searchParams }: { searchParams: Promise<{ etapa?: string }> }) {
  const u = await requireUsuario();
  const sp = await searchParams;
  const etapaId = sp.etapa ? Number(sp.etapa) : undefined;
  const [{ data: etapas }, ranking] = await Promise.all([
    db.from("etapas").select("id,titulo,tem_quiz,ativa").order("ordem"),
    calcularRanking(etapaId),
  ]);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Ranking</h1>
      <div className="flex flex-wrap gap-2">
        <a
          href="/ranking"
          className={`btn text-xs px-4 py-2 ${!etapaId ? "btn-primary" : ""}`}
        >
          Geral
        </a>
        {(etapas ?? []).filter((e) => e.tem_quiz && e.ativa).map((e) => (
          <a
            key={e.id}
            href={`/ranking?etapa=${e.id}`}
            className={`btn text-xs px-4 py-2 ${etapaId === e.id ? "btn-primary" : ""}`}
          >
            Etapa {e.id}
          </a>
        ))}
      </div>
      <div className="card overflow-hidden">
        {ranking.length === 0 ? (
          <div className="px-4 py-8 text-center muted text-sm">Sem pontuações ainda.</div>
        ) : (
          <ul>
            {ranking.map((l, i) => {
              const eu = l.usuario_id === u.id;
              return (
                <li
                  key={l.usuario_id}
                  className={`flex items-center gap-3 px-4 py-3 border-b border-neutral-800 last:border-0 ${
                    eu ? "bg-neutral-800/50" : ""
                  }`}
                >
                  <span className="text-xl w-8 text-center shrink-0">
                    {MEDALS[i] ?? <span className="text-sm muted font-mono">{i + 1}</span>}
                  </span>
                  <span className="flex-1 font-medium text-sm truncate">
                    {l.nome}
                    {eu && <span className="muted text-xs ml-1">(você)</span>}
                  </span>
                  <span
                    className="font-bold text-sm px-3 py-1 rounded-full"
                    style={{ background: "#00D11520", color: "#00D115" }}
                  >
                    {l.pontos} pts
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
