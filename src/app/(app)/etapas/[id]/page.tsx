import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireUsuario } from "@/lib/auth";
import { db } from "@/lib/db";
import { PESO, PONTOS_MAX } from "@/lib/quiz";

export default async function EtapaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const etapaId = Number(id);
  const u = await requireUsuario();

  const { data: etapa } = await db.from("etapas").select("*").eq("id", etapaId).maybeSingle();
  if (!etapa) notFound();

  if (etapa.id === 1) {
    return (
      <div className="space-y-5 max-w-lg mx-auto">
        <h1 className="text-2xl font-bold">
          Bem-vindo(a), {u.nome.split(" ")[0]}! 🚀
        </h1>
        <p className="text-base muted leading-relaxed">
          Este é o simulado prático da comunidade de{" "}
          <strong className="text-white">Inteligência Artificial e Dados</strong> do{" "}
          <strong className="text-white">Geração Caldeira</strong>.
        </p>
        <p className="text-sm leading-relaxed">
          Criamos este espaço de aluno para aluno com um único objetivo: te ajudar a fixar o conteúdo
          da plataforma e chegar na <strong>Prova Técnica</strong> com total segurança.
        </p>
        <div className="card p-5 space-y-3">
          <p className="font-bold text-sm">Como funciona:</p>
          <div className="space-y-2 text-sm">
            <div className="flex gap-3">
              <span>🎲</span>
              <span><strong>Sorteio inteligente:</strong> <span className="muted">10 perguntas (4 fáceis, 4 médias, 2 difíceis)</span></span>
            </div>
            <div className="flex gap-3">
              <span>⭐</span>
              <span><strong>Pontos:</strong> <span className="muted">{PESO.facil}, {PESO.medio} ou {PESO.dificil} por dificuldade — máximo {PONTOS_MAX} pts</span></span>
            </div>
            <div className="flex gap-3">
              <span>🔁</span>
              <span><strong>Sem limite:</strong> <span className="muted">tente quantas vezes quiser</span></span>
            </div>
            <div className="flex gap-3">
              <span>💡</span>
              <span><strong>Feedback:</strong> <span className="muted">explicação após cada resposta</span></span>
            </div>
          </div>
        </div>
        <Link href="/etapas" className="btn btn-primary w-full justify-center">
          Vamo dale!
        </Link>
      </div>
    );
  }

  if (!etapa.ativa) {
    return (
      <div className="space-y-4 max-w-lg mx-auto">
        <h1 className="text-2xl font-bold">{etapa.titulo}</h1>
        <p className="muted">Em breve.</p>
        <Link href="/etapas" className="btn">Voltar</Link>
      </div>
    );
  }

  return (
    <div className="space-y-5 max-w-lg mx-auto">
      <div>
        <p className="text-xs muted mb-1">Etapa {etapa.id}</p>
        <h1 className="text-2xl font-bold">{etapa.titulo}</h1>
        {etapa.descricao && <p className="muted mt-2 leading-relaxed">{etapa.descricao}</p>}
      </div>
      <div className="flex flex-col gap-3">
        <form action={`/api/quiz/iniciar?etapa=${etapa.id}&redirect=1`} method="post">
          <button className="btn btn-primary w-full justify-center">Começar quiz</button>
        </form>
        <Link href="/etapas" className="btn w-full justify-center">Voltar</Link>
      </div>
    </div>
  );
}
