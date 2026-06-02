"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState<string | null>(null);
  const [carregando, setCarregando] = useState(false);

  async function submeter(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);
    setCarregando(true);
    const r = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });
    const j = await r.json();
    setCarregando(false);
    if (!r.ok) return setErro(j.erro ?? "Erro");
    router.push(j.precisaTrocarSenha ? "/trocar-senha" : "/etapas");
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
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">GC Quiz</h1>
          <p className="text-white/70 text-sm mt-1">Trilha IA e Dados · Geração Caldeira</p>
        </div>
        <div className="bg-[#111111] rounded-3xl p-6 space-y-5 shadow-2xl">
          <h2 className="font-bold text-lg">Entrar</h2>
          <form onSubmit={submeter} className="space-y-3">
            <input
              className="input"
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="input"
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
            />
            {erro && <p className="text-red-400 text-sm">{erro}</p>}
            <button className="btn btn-primary w-full justify-center" disabled={carregando}>
              {carregando ? "Entrando..." : "Entrar"}
            </button>
          </form>
          <p className="text-sm muted text-center">
            Não tem conta?{" "}
            <Link href="/cadastro" className="text-white underline">
              Cadastre-se
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
