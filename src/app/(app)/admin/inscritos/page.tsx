import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function InscritosPage() {
  await requireAdmin();
  const { data: users } = await db.from("usuarios").select("id, nome, email, is_admin, precisa_trocar_senha, criado_em").order("criado_em", { ascending: false });
  const { data: tents } = await db.from("tentativas").select("usuario_id, etapa_id, pontos").eq("finalizada", true);

  const melhor = new Map<string, Map<number, number>>();
  for (const t of tents ?? []) {
    const m = melhor.get(t.usuario_id) ?? new Map();
    m.set(t.etapa_id, Math.max(m.get(t.etapa_id) ?? 0, t.pontos));
    melhor.set(t.usuario_id, m);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Inscritos</h1>
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-neutral-900 text-left">
            <tr>
              <th className="px-4 py-2">Nome</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Etapas</th>
              <th className="px-4 py-2 text-right">Total</th>
              <th className="px-4 py-2"></th>
            </tr>
          </thead>
          <tbody>
            {(users ?? []).map((u) => {
              const m = melhor.get(u.id);
              const etapas = m ? Array.from(m.entries()).sort(([a], [b]) => a - b).map(([e, p]) => `E${e}:${p}`).join(" ") : "—";
              const total = m ? Array.from(m.values()).reduce((a, b) => a + b, 0) : 0;
              return (
                <tr key={u.id} className="border-t border-neutral-800">
                  <td className="px-4 py-2">{u.nome} {u.is_admin && <span className="muted text-xs">(admin)</span>}</td>
                  <td className="px-4 py-2 muted">{u.email}</td>
                  <td className="px-4 py-2 muted text-xs">{etapas}</td>
                  <td className="px-4 py-2 text-right font-medium">{total}</td>
                  <td className="px-4 py-2 text-right">
                    <form action="/api/admin/reset-senha" method="post">
                      <input type="hidden" name="userId" value={u.id} />
                      <button className="btn text-xs">Reset senha</button>
                    </form>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
