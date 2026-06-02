"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavToggle() {
  const pathname = usePathname();
  const isRanking = pathname.startsWith("/ranking");

  return (
    <div className="inline-flex p-1 rounded-full bg-black/20 text-sm">
      <Link
        href="/etapas"
        className={`px-4 py-1.5 rounded-full transition-colors font-semibold text-xs ${
          !isRanking ? "bg-white text-[#E8432D]" : "text-white/80 hover:text-white"
        }`}
      >
        Etapas
      </Link>
      <Link
        href="/ranking"
        className={`px-4 py-1.5 rounded-full transition-colors font-semibold text-xs ${
          isRanking ? "bg-white text-[#E8432D]" : "text-white/80 hover:text-white"
        }`}
      >
        Ranking
      </Link>
    </div>
  );
}
