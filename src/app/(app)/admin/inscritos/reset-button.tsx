"use client";

export function ResetButton({ userId }: { userId: string }) {
  async function handleReset() {
    if (!confirm("Resetar a senha deste usuário?")) return;
    const form = new FormData();
    form.set("userId", userId);
    const res = await fetch("/api/admin/reset-senha", { method: "POST", body: form });
    const json = await res.json();
    if (!res.ok) { alert("Erro: " + (json.erro ?? "desconhecido")); return; }
    alert(`Senha temporária: ${json.senhaTemp}\n\nO usuário precisará trocar ao fazer login.`);
  }

  return (
    <button className="btn text-xs" onClick={handleReset}>
      Reset senha
    </button>
  );
}
