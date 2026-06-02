"use client";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

type Pergunta = {
  id: string;
  enunciado: string;
  alternativas: string[];
  correta: number;
  explicacao: string;
  dificuldade: "facil" | "medio" | "dificil";
  etapa_id: number;
};

const VAZIA = (etapaId: number): Pergunta => ({
  id: "",
  enunciado: "",
  alternativas: ["", "", "", ""],
  correta: 0,
  explicacao: "",
  dificuldade: "facil",
  etapa_id: etapaId,
});

export default function PerguntasAdmin({ etapaId, perguntas }: { etapaId: number; perguntas: Pergunta[] }) {
  const router = useRouter();
  const [editando, setEditando] = useState<Pergunta | null>(null);
  const [importando, setImportando] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function salvar(p: Pergunta) {
    const method = p.id ? "PUT" : "POST";
    const r = await fetch("/api/admin/perguntas", {
      method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(p),
    });
    if (!r.ok) return alert("Erro ao salvar");
    setEditando(null);
    router.refresh();
  }

  async function remover(id: string) {
    if (!confirm("Remover pergunta?")) return;
    const r = await fetch(`/api/admin/perguntas?id=${id}`, { method: "DELETE" });
    if (!r.ok) return alert("Erro");
    router.refresh();
  }

  async function importarCSV(file: File) {
    setImportando(true);
    const fd = new FormData();
    fd.append("file", file);
    fd.append("etapaId", String(etapaId));
    const r = await fetch("/api/admin/perguntas/import", { method: "POST", body: fd });
    setImportando(false);
    const j = await r.json().catch(() => ({}));
    if (!r.ok) return alert(j.erro ?? "Erro");
    alert(`${j.inseridas ?? 0} perguntas importadas`);
    router.refresh();
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 items-center">
        <button className="btn btn-primary" onClick={() => setEditando(VAZIA(etapaId))}>Nova pergunta</button>
        <input
          ref={fileRef}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && importarCSV(e.target.files[0])}
        />
        <button className="btn" disabled={importando} onClick={() => fileRef.current?.click()}>
          {importando ? "Importando..." : "Importar CSV"}
        </button>
        <span className="muted text-xs">CSV: enunciado,alt1,alt2,alt3,alt4,correta(0-3),explicacao,dificuldade</span>
      </div>

      {editando && (
        <div className="card p-4 space-y-3">
          <textarea
            className="input min-h-[80px]"
            placeholder="Enunciado"
            value={editando.enunciado}
            onChange={(e) => setEditando({ ...editando, enunciado: e.target.value })}
          />
          {editando.alternativas.map((a, i) => (
            <div key={i} className="flex gap-2 items-center">
              <input
                type="radio"
                name="correta"
                checked={editando.correta === i}
                onChange={() => setEditando({ ...editando, correta: i })}
              />
              <input
                className="input"
                placeholder={`Alternativa ${i + 1}`}
                value={a}
                onChange={(e) => setEditando({
                  ...editando,
                  alternativas: editando.alternativas.map((v, idx) => (idx === i ? e.target.value : v)),
                })}
              />
            </div>
          ))}
          <textarea
            className="input min-h-[60px]"
            placeholder="Explicação"
            value={editando.explicacao}
            onChange={(e) => setEditando({ ...editando, explicacao: e.target.value })}
          />
          <select
            className="input"
            value={editando.dificuldade}
            onChange={(e) => setEditando({ ...editando, dificuldade: e.target.value as Pergunta["dificuldade"] })}
          >
            <option value="facil">Fácil</option>
            <option value="medio">Médio</option>
            <option value="dificil">Difícil</option>
          </select>
          <div className="flex gap-2">
            <button className="btn btn-primary" onClick={() => salvar(editando)}>Salvar</button>
            <button className="btn" onClick={() => setEditando(null)}>Cancelar</button>
          </div>
        </div>
      )}

      <p className="muted text-sm">{perguntas.length} perguntas nesta etapa</p>

      <div className="space-y-2">
        {perguntas.map((p) => (
          <div key={p.id} className="card p-3 flex gap-3 items-start">
            <div className="flex-1 space-y-1">
              <p className="text-sm">{p.enunciado}</p>
              <p className="muted text-xs">{p.dificuldade} · resposta: {p.alternativas[p.correta]}</p>
            </div>
            <div className="flex gap-2">
              <button className="btn text-xs" onClick={() => setEditando(p)}>Editar</button>
              <button className="btn text-xs" onClick={() => remover(p.id)}>Remover</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
