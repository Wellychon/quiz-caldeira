"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { PESO, PONTOS_MAX } from "@/lib/quiz";

type Pergunta = {
  id: string;
  enunciado: string;
  alternativas: string[];
  correta: number;
  explicacao: string;
  dificuldade: "facil" | "medio" | "dificil";
};

type Tentativa = {
  id: string;
  etapa_id: number;
  finalizada: boolean;
  pontos: number;
  acertos: number;
  total: number;
  respostas: number[];
};

const DIFIC_COLOR: Record<string, string> = {
  facil: "#2EB442",
  medio: "#D93BBA",
  dificil: "#E8432D",
};

export default function QuizClient({ tentativa, perguntas }: { tentativa: Tentativa; perguntas: Pergunta[] }) {
  const router = useRouter();
  const [idx, setIdx] = useState(0);
  const [respostas, setRespostas] = useState<number[]>(
    tentativa.respostas.length ? tentativa.respostas : new Array(perguntas.length).fill(-1)
  );
  const [revelada, setRevelada] = useState(false);
  const [finalizada, setFinalizada] = useState(tentativa.finalizada);
  const [resultado, setResultado] = useState<{ pontos: number; acertos: number } | null>(
    finalizada ? { pontos: tentativa.pontos, acertos: tentativa.acertos } : null
  );
  const [enviando, setEnviando] = useState(false);
  const [key, setKey] = useState(0);

  const p = perguntas[idx];
  const marcada = respostas[idx];
  const acertou = marcada === p?.correta;
  const ultima = idx === perguntas.length - 1;

  function marcar(alt: number) {
    if (revelada || finalizada) return;
    setRespostas((r) => r.map((v, i) => (i === idx ? alt : v)));
    setRevelada(true);
  }

  function proxima() {
    setRevelada(false);
    setIdx((i) => i + 1);
    setKey((k) => k + 1);
  }

  async function finalizar() {
    setEnviando(true);
    const r = await fetch("/api/quiz/finalizar", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ tentativaId: tentativa.id, respostas }),
    });
    const j = await r.json();
    setEnviando(false);
    if (!r.ok) return alert(j.erro ?? "Erro");
    setResultado({ pontos: j.pontos, acertos: j.acertos });
    setFinalizada(true);
    router.refresh();
  }

  if (finalizada && resultado) {
    const pct = Math.round((resultado.pontos / PONTOS_MAX) * 100);
    return (
      <div className="space-y-5 max-w-lg mx-auto fade-up">
        <div className="card p-6 text-center space-y-3">
          <p className="muted text-sm">Resultado final</p>
          <p className="text-5xl font-bold" style={{ color: "#2EB442" }}>{resultado.pontos}</p>
          <p className="muted text-sm">de {PONTOS_MAX} pontos · {resultado.acertos} de {perguntas.length} acertos</p>
          <div className="h-2 bg-neutral-800 rounded-full overflow-hidden mt-2">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${pct}%`, background: "#2EB442" }}
            />
          </div>
        </div>
        <div className="space-y-3">
          {perguntas.map((q, i) => {
            const m = respostas[i];
            const ok = m === q.correta;
            return (
              <div key={q.id} className="card p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs flex-wrap">
                  <span className="muted">#{i + 1}</span>
                  <span
                    className="px-2 py-0.5 rounded-full text-white font-semibold"
                    style={{ background: DIFIC_COLOR[q.dificuldade] }}
                  >
                    {q.dificuldade} · {PESO[q.dificuldade]}pt
                  </span>
                  <span className={ok ? "text-green-400 font-semibold" : "text-red-400 font-semibold"}>
                    {ok ? "✓ acertou" : "✗ errou"}
                  </span>
                </div>
                <p className="font-medium text-sm leading-relaxed">{q.enunciado}</p>
                <ul className="space-y-1.5">
                  {q.alternativas.map((alt, j) => {
                    let bg = "border-neutral-800 text-neutral-400";
                    if (j === q.correta) bg = "border-green-700 bg-green-950/40 text-green-300";
                    else if (j === m) bg = "border-red-700 bg-red-950/40 text-red-300";
                    return (
                      <li key={j} className={`px-3 py-2 border rounded-xl text-sm ${bg}`}>
                        {alt}
                      </li>
                    );
                  })}
                </ul>
                <p className="text-xs muted border-t border-neutral-800 pt-2 leading-relaxed">
                  <strong className="text-white">Explicação:</strong> {q.explicacao}
                </p>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col gap-2">
          <Link href={`/etapas/${tentativa.etapa_id}`} className="btn btn-primary w-full justify-center">
            Tentar de novo
          </Link>
          <div className="flex gap-2">
            <Link href="/ranking" className="btn flex-1 justify-center">Ranking</Link>
            <Link href="/etapas" className="btn flex-1 justify-center">Etapas</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-lg mx-auto">
      <div className="space-y-2 fade-in">
        <div className="flex items-center justify-between text-xs">
          <span className="muted">Pergunta {idx + 1} de {perguntas.length}</span>
          <span
            className="px-2 py-0.5 rounded-full text-white font-semibold text-xs"
            style={{ background: DIFIC_COLOR[p.dificuldade] }}
          >
            {p.dificuldade} · {PESO[p.dificuldade]}pt
          </span>
        </div>
        <div className="h-1.5 bg-neutral-800 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${((idx + (revelada ? 1 : 0)) / perguntas.length) * 100}%`,
              background: "#E8432D",
            }}
          />
        </div>
      </div>

      <div key={key} className="card p-5 space-y-4 fade-up">
        <p className="font-semibold text-base leading-relaxed">{p.enunciado}</p>
        <ul className="space-y-2.5">
          {p.alternativas.map((alt, j) => {
            const escolhida = j === marcada;
            let cls = "border-neutral-700 hover:border-neutral-500 hover:bg-neutral-800/50 text-neutral-200";
            if (revelada) {
              if (j === p.correta) cls = "border-green-600 bg-green-950/40 text-green-200";
              else if (escolhida) cls = "border-red-600 bg-red-950/40 text-red-200";
              else cls = "border-neutral-800 text-neutral-600";
            }
            return (
              <li key={j}>
                <button
                  onClick={() => marcar(j)}
                  disabled={revelada}
                  aria-pressed={escolhida}
                  aria-label={`Opção ${j + 1}: ${alt}`}
                  className={`w-full text-left px-4 py-3 border rounded-xl transition-all text-sm leading-relaxed ${cls}`}
                  style={{ minHeight: "48px" }}
                >
                  {alt}
                </button>
              </li>
            );
          })}
        </ul>

        {revelada && (
          <div
            role="status"
            aria-live="polite"
            className={`border-t pt-3 space-y-1.5 slide-right ${acertou ? "border-green-900" : "border-red-900"}`}
          >
            <p className={`text-sm font-bold ${acertou ? "text-green-400" : "text-red-400"}`}>
              {acertou ? "✓ Correto!" : "✗ Resposta errada"}
            </p>
            {!acertou && (
              <p className="text-sm muted leading-relaxed">
                <strong className="text-white">Por quê:</strong> {p.explicacao}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-end">
        {revelada && (
          ultima ? (
            <button
              onClick={finalizar}
              disabled={enviando}
              className="btn btn-primary w-full justify-center"
              aria-busy={enviando}
            >
              {enviando ? <><span className="spinner" aria-hidden="true" />Calculando...</> : "Ver resultado"}
            </button>
          ) : (
            <button onClick={proxima} className="btn btn-primary w-full justify-center">
              Próxima →
            </button>
          )
        )}
      </div>
    </div>
  );
}
