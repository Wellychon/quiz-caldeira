import { requireUsuario } from "@/lib/auth";
import { db } from "@/lib/db";
import { PONTOS_MAX } from "@/lib/quiz";

const DOMINIO_MIN = Math.ceil(PONTOS_MAX * 0.75); // 14/18

export default async function DesempenhoPage() {
  const u = await requireUsuario();

  const [{ data: etapas }, { data: tentativas }] = await Promise.all([
    db.from("etapas").select("id,titulo,tem_quiz,ativa").order("ordem"),
    db
      .from("tentativas")
      .select("etapa_id, pontos, finalizada")
      .eq("usuario_id", u.id)
      .eq("finalizada", true),
  ]);

  const quizEtapas = (etapas ?? []).filter((e) => e.tem_quiz && e.ativa);

  type Stats = { melhor: number; tentativas: number };
  const stats = new Map<number, Stats>();
  for (const t of tentativas ?? []) {
    const cur = stats.get(t.etapa_id) ?? { melhor: 0, tentativas: 0 };
    stats.set(t.etapa_id, {
      melhor: Math.max(cur.melhor, t.pontos),
      tentativas: cur.tentativas + 1,
    });
  }

  const feitas = quizEtapas.filter((e) => stats.has(e.id));
  const naoFeitas = quizEtapas.filter((e) => !stats.has(e.id));

  const dominadas = feitas.filter((e) => (stats.get(e.id)?.melhor ?? 0) >= DOMINIO_MIN);
  const revisar = feitas.filter((e) => (stats.get(e.id)?.melhor ?? 0) < DOMINIO_MIN);

  return (
    <div className="space-y-6 fade-in">
      <div className="fade-up">
        <h1 className="text-2xl font-bold">Desempenho</h1>
        <p className="muted text-sm mt-1">Seu histórico de pontuação por etapa.</p>
      </div>

      <div className="grid grid-cols-3 gap-3 fade-up stagger-1">
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold" style={{ color: "#00D115" }}>{dominadas.length}</p>
          <p className="text-xs muted mt-0.5">Dominadas</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold" style={{ color: "#FF47ED" }}>{revisar.length}</p>
          <p className="text-xs muted mt-0.5">Revisar</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-neutral-400">{naoFeitas.length}</p>
          <p className="text-xs muted mt-0.5">Pendentes</p>
        </div>
      </div>

      {feitas.length > 0 && (
        <section className="space-y-3 fade-up stagger-2">
          <h2 className="text-sm font-semibold muted uppercase tracking-wider">Etapas realizadas</h2>
          {feitas.map((e) => {
            const s = stats.get(e.id)!;
            const pct = Math.round((s.melhor / PONTOS_MAX) * 100);
            const dominada = s.melhor >= DOMINIO_MIN;
            return (
              <div key={e.id} className="card p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs muted">Etapa {e.id}</p>
                    <p className="font-semibold text-sm leading-snug">{e.titulo}</p>
                  </div>
                  <span
                    className="shrink-0 text-xs font-bold px-2.5 py-1 rounded-full"
                    style={
                      dominada
                        ? { background: "#00D11520", color: "#00D115" }
                        : { background: "#FF47ED20", color: "#FF47ED" }
                    }
                  >
                    {dominada ? "✓ Dominado" : "↻ Revisar"}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="muted">Melhor: <strong className="text-white">{s.melhor}/{PONTOS_MAX} pts</strong></span>
                    <span className="muted">{s.tentativas} {s.tentativas === 1 ? "tentativa" : "tentativas"}</span>
                  </div>
                  <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${pct}%`,
                        background: dominada ? "#00D115" : "#743BFF",
                      }}
                    />
                  </div>
                </div>
                <a
                  href={`/etapas/${e.id}`}
                  className="btn text-xs px-4 py-2 w-full justify-center"
                >
                  {dominada ? "Jogar de novo" : "Treinar"}
                </a>
              </div>
            );
          })}
        </section>
      )}

      {naoFeitas.length > 0 && (
        <section className="space-y-2 fade-up stagger-3">
          <h2 className="text-sm font-semibold muted uppercase tracking-wider">Ainda não realizadas</h2>
          {naoFeitas.map((e) => (
            <div key={e.id} className="card p-4 flex items-center justify-between gap-3 opacity-60">
              <div>
                <p className="text-xs muted">Etapa {e.id}</p>
                <p className="font-medium text-sm">{e.titulo}</p>
              </div>
              <a href={`/etapas/${e.id}`} className="btn btn-primary text-xs px-4 py-2 shrink-0">
                Iniciar
              </a>
            </div>
          ))}
        </section>
      )}

      {feitas.length === 0 && naoFeitas.length === 0 && (
        <div className="card p-8 text-center muted text-sm">
          Nenhuma etapa com quiz disponível ainda.
        </div>
      )}
    </div>
  );
}
