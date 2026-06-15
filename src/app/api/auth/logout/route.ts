import { NextRequest, NextResponse } from "next/server";
import { destruirSessao } from "@/lib/auth";

export async function POST(request: NextRequest) {
  await destruirSessao();
  return NextResponse.redirect(new URL("/login", request.url), { status: 303 });
}
