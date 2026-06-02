import Link from "next/link";
import { requireUsuario } from "@/lib/auth";
import { db } from "@/lib/db";

const ICONES: Record<number, string> = {
  1: "👋",
  2: "🚀",
  3: "🐍",
  4: "📊",
  5: "📈",
  6: "🧩",
};

export default async function EtapasPage() {
  const u = await requireUsuario();
  const [{ data: etapas }, { data: tentativas }] = await Promise.all([
    db.from("etapas").select("*").order("ordem"),
    db.from("tentativas")
      .select("etapa_id, pontos, finalizada")
      .eq("usuario_id", u.id)
      .eq("finalizada", true),
  ]);

  const melhor = new Map<number, number>();
  for (const t of tentativas ?? []) {
    const cur = melhor.get(t.etapa_id) ?? 0;
    if (t.pontos > cur) melhor.set(t.etapa_id, t.pontos);
  }

  // Liberação progressiva: mapeia cada quiz-etapa à etapa anterior (por ordem)
  const quizOrdenados = (etapas ?? [])
    .filter((e) => e.tem_quiz)
    .sort((a, b) => a.ordem - b.ordem);

  const prevQuizMap = new Map<number, number>();
  for (let i = 1; i < quizOrdenados.length; i++) {
    prevQuizMap.set(quizOrdenados[i].id, quizOrdenados[i - 1].id);
  }

  const STAGGER = ["stagger-1","stagger-2","stagger-3","stagger-4","stagger-5","stagger-6"];

  return (
    <div className="space-y-6 fade-in">
      <div className="fade-up">
        <h1 className="text-2xl font-bold">Etapas</h1>
        <p className="muted text-sm mt-1">Complete cada etapa para desbloquear a próxima.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {(etapas ?? []).map((e, idx) => {
          const semQuiz = !e.tem_quiz;
          const prevId = prevQuizMap.get(e.id);
          const prevConcluida = prevId === undefined || melhor.has(prevId);
          const bloqueada = !e.ativa || (!semQuiz && !prevConcluida);
          const best = melhor.get(e.id);
          const concluida = melhor.has(e.id);

          return (
            <div
              key={e.id}
              className={`card fade-up ${STAGGER[idx] ?? "stagger-6"} flex flex-col overflow-hidden ${
                bloqueada ? "opacity-60" : "card-hover"
              }`}
            >
              <div
                className="aspect-video flex items-center justify-center text-6xl relative"
                style={{
                  background: bloqueada
                    ? "#1a1a1a"
                    : concluida
                    ? "linear-gradient(135deg, #1a2e1a 0%, #0f1f0f 100%)"
                    : "linear-gradient(135deg, #2a1a1a 0%, #1f0f0f 100%)",
                }}
              >
                <span className={bloqueada ? "grayscale" : ""}>{ICONES[e.id] ?? "❓"}</span>
                {concluida && (
                  <span className="absolute top-2 right-2 text-xs font-bold bg-[#2EB442] text-white px-2 py-0.5 rounded-full">
                    ✓ {best} pts
                  </span>
                )}
                {bloqueada && !e.ativa && (
                  <span className="absolute top-2 right-2 text-xs font-medium bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded-full">
                    Em breve
                  </span>
                )}
                {bloqueada && e.ativa && (
                  <span className="absolute top-2 right-2 text-xs font-medium bg-neutral-800 text-neutral-400 px-2 py-0.5 rounded-full">
                    🔒 Bloqueada
                  </span>
                )}
              </div>

              <div className="p-4 flex flex-col gap-3 flex-1">
                <div>
                  <p className="text-xs muted mb-1">Etapa {e.id}</p>
                  <h2 className="font-bold leading-tight">{e.titulo}</h2>
                  {e.descricao && <p className="muted text-sm mt-1 line-clamp-2">{e.descricao}</p>}
                </div>

                {bloqueada && e.ativa && prevId && (
                  <p className="text-xs text-[#E8432D]">
                    Conclua a etapa {prevId} primeiro
                  </p>
                )}

                <div className="mt-auto">
                  {semQuiz ? (
                    <Link href={`/etapas/${e.id}`} className="btn w-full justify-center">
                      Abrir
                    </Link>
                  ) : bloqueada ? (
                    <button className="btn w-full justify-center" disabled>
                      {e.ativa ? "Bloqueada" : "Em breve"}
                    </button>
                  ) : (
                    <Link href={`/etapas/${e.id}`} className="btn btn-primary w-full justify-center">
                      {concluida ? "Jogar de novo" : "Iniciar"}
                    </Link>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
