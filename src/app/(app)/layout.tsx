import { redirect } from "next/navigation";
import Link from "next/link";
import { getUsuario } from "@/lib/auth";
import { NavToggle } from "./nav-toggle";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const u = await getUsuario();
  if (!u) redirect("/login");
  if (u.precisa_trocar_senha) redirect("/trocar-senha");

  return (
    <div className="min-h-screen flex flex-col">
      <header
        role="banner"
        aria-label="Navegação principal"
        className="sticky top-0 z-50"
        style={{
          background: "#E8432D",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link href="/etapas" className="font-bold text-white text-base whitespace-nowrap mr-auto">
            GC Quiz
          </Link>
          <NavToggle />
          <div className="flex items-center gap-3 text-sm">
            {u.is_admin && (
              <Link href="/admin" className="text-white/80 hover:text-white text-xs font-medium">
                Admin
              </Link>
            )}
            <form action="/api/auth/logout" method="post">
              <button className="text-white/80 hover:text-white text-xs font-medium">Sair</button>
            </form>
          </div>
        </div>
        <div className="max-w-3xl mx-auto px-4 pb-1 text-[11px] text-white/60 truncate hidden sm:block">
          {u.nome}
        </div>
      </header>
      <main id="main" className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 pb-10 fade-in">{children}</main>
      <a
        href="https://instagram.com/jorgejambo"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-3 right-3 z-50 text-[11px] text-white/30 hover:text-white/60 transition-colors select-none"
      >
        created by @jorgejambo
      </a>
    </div>
  );
}
