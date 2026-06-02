import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminPage() {
  await requireAdmin();
  const [{ count: usuarios }, { count: perguntas }, { count: tentativas }] = await Promise.all([
    db.from("usuarios").select("*", { count: "exact", head: true }),
    db.from("perguntas").select("*", { count: "exact", head: true }),
    db.from("tentativas").select("*", { count: "exact", head: true }).eq("finalizada", true),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Admin</h1>
      <div className="grid grid-cols-3 gap-3">
        <div className="card p-4"><p className="muted text-xs">Inscritos</p><p className="text-2xl font-semibold">{usuarios ?? 0}</p></div>
        <div className="card p-4"><p className="muted text-xs">Perguntas</p><p className="text-2xl font-semibold">{perguntas ?? 0}</p></div>
        <div className="card p-4"><p className="muted text-xs">Tentativas finalizadas</p><p className="text-2xl font-semibold">{tentativas ?? 0}</p></div>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link href="/admin/inscritos" className="btn">Inscritos</Link>
        <Link href="/admin/perguntas" className="btn">Perguntas</Link>
        <Link href="/ranking" className="btn">Ranking</Link>
      </div>
    </div>
  );
}
