import { redirect } from "next/navigation";
import { getUsuario } from "@/lib/auth";

export default async function Home() {
  const u = await getUsuario();
  redirect(u ? "/etapas" : "/login");
}
