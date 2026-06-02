"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function TrocarSenhaPage() {
  const router = useRouter();
  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  async function submeter(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    const r = await fetch("/api/auth/trocar-senha", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ senhaAtual, novaSenha }),
    });
    const j = await r.json();
    if (!r.ok) return setErro(j.erro ?? "Erro");
    router.push("/etapas");
    router.refresh();
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6"
      style={{
        background: "#E8432D",
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
        backgroundSize: "28px 28px",
      }}
    >
      <div className="w-full max-w-sm">
        <div className="bg-[#111111] rounded-3xl p-6 space-y-5 shadow-2xl">
          <h1 className="font-bold text-lg">Trocar senha</h1>
          <form onSubmit={submeter} className="space-y-3">
            <input
              className="input"
              type="password"
              placeholder="Senha atual"
              value={senhaAtual}
              onChange={(e) => setSenhaAtual(e.target.value)}
              required
            />
            <input
              className="input"
              type="password"
              placeholder="Nova senha (mín. 6)"
              value={novaSenha}
              onChange={(e) => setNovaSenha(e.target.value)}
              required
              minLength={6}
            />
            {erro && <p className="text-red-400 text-sm">{erro}</p>}
            <button className="btn btn-primary w-full justify-center">Trocar senha</button>
          </form>
        </div>
      </div>
    </div>
  );
}
