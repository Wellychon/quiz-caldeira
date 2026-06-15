"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavToggle() {
  const pathname = usePathname();
  const isRanking = pathname.startsWith("/ranking");
  const isDesempenho = pathname.startsWith("/desempenho");
  const isEtapas = !isRanking && !isDesempenho;

  return (
    <div className="inline-flex gap-1 text-sm">
      <Link
        href="/etapas"
        className={`px-4 py-1.5 rounded-full transition-colors font-semibold text-xs ${
          isEtapas ? "bg-black text-[#00D115]" : "text-black/60 hover:text-black"
        }`}
      >
        Etapas
      </Link>
      <Link
        href="/desempenho"
        className={`px-4 py-1.5 rounded-full transition-colors font-semibold text-xs ${
          isDesempenho ? "bg-black text-[#00D115]" : "text-black/60 hover:text-black"
        }`}
      >
        Desempenho
      </Link>
      <Link
        href="/ranking"
        className={`px-4 py-1.5 rounded-full transition-colors font-semibold text-xs ${
          isRanking ? "bg-black text-[#00D115]" : "text-black/60 hover:text-black"
        }`}
      >
        Ranking
      </Link>
    </div>
  );
}
